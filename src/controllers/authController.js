const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { sendVerificationEmail } = require('../config/email');

const STATIC_VERIFICATION_OTP = process.env.STATIC_VERIFICATION_OTP || '123456';

const signToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

const buildVerificationUrl = (req, rawToken) => {
  const frontendUrl = process.env.FRONTEND_URL;
  if (frontendUrl) {
    return `${frontendUrl.replace(/\/$/, '')}/verify-email?token=${rawToken}`;
  }
  return `${req.protocol}://${req.get('host')}/api/auth/verify-email/${rawToken}`;
};

const sendVerificationEmailSafely = async (payload) => {
  try {
    await sendVerificationEmail(payload);
  } catch (err) {
    console.warn(`Verification email skipped/failed (${err.message}). Use OTP ${STATIC_VERIFICATION_OTP}.`);
  }
};

const register = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required',
      });
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists',
      });
    }

    const user = new User({ name, email, password, phone: phone || '' });
    const rawToken = user.generateVerificationToken();
    await user.save();

    const verificationUrl = buildVerificationUrl(req, rawToken);
    await sendVerificationEmailSafely({
      to: user.email,
      name: user.name,
      verificationUrl,
    });

    res.status(201).json({
      success: true,
      message: 'Registration successful. Please verify your email before logging in.',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          isVerified: user.isVerified,
        },
      },
    });
  } catch (err) {
    next(err);
  }
};

const verifyEmail = async (req, res, next) => {
  try {
    const rawToken = req.params.token || req.body.token;
    const { email, otp } = req.body || {};

    let user = null;

    if (otp !== undefined || (email && rawToken === STATIC_VERIFICATION_OTP)) {
      const providedOtp = String(otp !== undefined ? otp : rawToken).trim();
      if (!email) {
        return res.status(400).json({
          success: false,
          message: 'Email is required for OTP verification',
        });
      }

      if (providedOtp !== STATIC_VERIFICATION_OTP) {
        return res.status(400).json({
          success: false,
          message: 'Invalid OTP',
        });
      }

      user = await User.findOne({ email: email.toLowerCase().trim() }).select(
        '+emailVerificationToken +emailVerificationExpires'
      );

      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found',
        });
      }
    } else {
      if (!rawToken) {
        return res.status(400).json({
          success: false,
          message: 'Verification token or OTP is required',
        });
      }

      const hashedToken = crypto
        .createHash('sha256')
        .update(rawToken)
        .digest('hex');

      user = await User.findOne({
        emailVerificationToken: hashedToken,
        emailVerificationExpires: { $gt: new Date() },
      }).select('+emailVerificationToken +emailVerificationExpires');

      if (!user) {
        return res.status(400).json({
          success: false,
          message: 'Invalid or expired verification token',
        });
      }
    }

    user.isVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
    await user.save();

    const token = signToken(user._id);

    res.json({
      success: true,
      message: 'Email verified successfully',
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          isVerified: user.isVerified,
        },
      },
    });
  } catch (err) {
    next(err);
  }
};

const resendVerification = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required',
      });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    if (user.isVerified) {
      return res.status(400).json({
        success: false,
        message: 'Email is already verified',
      });
    }

    const rawToken = user.generateVerificationToken();
    await user.save();

    const verificationUrl = buildVerificationUrl(req, rawToken);
    await sendVerificationEmailSafely({
      to: user.email,
      name: user.name,
      verificationUrl,
    });

    res.json({
      success: true,
      message: 'Verification email sent',
    });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required',
      });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() }).select(
      '+password'
    );

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    if (!user.isVerified) {
      return res.status(403).json({
        success: false,
        message: 'Please verify your email address before logging in',
        needsVerification: true,
      });
    }

    const token = signToken(user._id);

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          avatar: user.avatar,
          address: user.address,
          role: user.role,
          isVerified: user.isVerified,
        },
      },
    });
  } catch (err) {
    next(err);
  }
};

const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required',
      });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    const rawResetToken = crypto.randomBytes(32).toString('hex');
    user.passwordResetToken = crypto
      .createHash('sha256')
      .update(rawResetToken)
      .digest('hex');
    user.passwordResetExpires = new Date(Date.now() + 15 * 60 * 1000);
    await user.save();

    res.json({
      success: true,
      message: `Password reset initiated. Use OTP ${STATIC_VERIFICATION_OTP} to reset your password.`,
    });
  } catch (err) {
    next(err);
  }
};

const resetPassword = async (req, res, next) => {
  try {
    const { email, otp, token, newPassword } = req.body;

    if (!newPassword || String(newPassword).length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters',
      });
    }

    let user = null;
    if (otp !== undefined) {
      if (!email) {
        return res.status(400).json({
          success: false,
          message: 'Email is required for OTP password reset',
        });
      }

      if (String(otp).trim() !== STATIC_VERIFICATION_OTP) {
        return res.status(400).json({
          success: false,
          message: 'Invalid OTP',
        });
      }

      user = await User.findOne({ email: email.toLowerCase().trim() }).select(
        '+password +passwordResetToken +passwordResetExpires'
      );
    } else if (token) {
      const hashedToken = crypto
        .createHash('sha256')
        .update(token)
        .digest('hex');

      user = await User.findOne({
        passwordResetToken: hashedToken,
        passwordResetExpires: { $gt: new Date() },
      }).select('+password +passwordResetToken +passwordResetExpires');
    } else {
      return res.status(400).json({
        success: false,
        message: 'OTP or reset token is required',
      });
    }

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired password reset request',
      });
    }

    user.password = newPassword;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save();

    res.json({
      success: true,
      message: 'Password reset successful. Please log in with your new password.',
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  register,
  verifyEmail,
  resendVerification,
  login,
  forgotPassword,
  resetPassword,
};
