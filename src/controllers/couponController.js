const Coupon = require('../models/Coupon');

/**
 * Evaluates a coupon code against an order subtotal.
 * Returns { coupon, discountAmount, finalAmount } or throws an error with statusCode.
 */
const evaluateCoupon = async (rawCode, subtotal) => {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) {
    const err = new Error('Coupon code is required');
    err.statusCode = 400;
    throw err;
  }

  const coupon = await Coupon.findOne({ code, isActive: true });
  if (!coupon) {
    const err = new Error('Invalid or inactive coupon code');
    err.statusCode = 404;
    throw err;
  }

  if (coupon.expiresAt < new Date()) {
    const err = new Error('Coupon has expired');
    err.statusCode = 400;
    throw err;
  }

  if (subtotal < coupon.minOrderAmount) {
    const err = new Error(
      `Minimum order amount of ${coupon.minOrderAmount} is required for this coupon`
    );
    err.statusCode = 400;
    throw err;
  }

  let discountAmount =
    coupon.discountType === 'percentage'
      ? Math.round((subtotal * coupon.discountValue) / 100)
      : coupon.discountValue;

  if (coupon.maxDiscount !== null && discountAmount > coupon.maxDiscount) {
    discountAmount = coupon.maxDiscount;
  }

  discountAmount = Math.min(discountAmount, subtotal);
  const finalAmount = Math.max(0, subtotal - discountAmount);

  return { coupon, discountAmount, finalAmount };
};

const validateCoupon = async (req, res, next) => {
  try {
    const { code, orderAmount } = req.body;
    const subtotal = Number(orderAmount);

    if (Number.isNaN(subtotal) || subtotal < 0) {
      return res.status(400).json({
        success: false,
        message: 'Valid orderAmount is required',
      });
    }

    const { coupon, discountAmount, finalAmount } = await evaluateCoupon(
      code,
      subtotal
    );

    res.json({
      success: true,
      message: 'Coupon applied successfully',
      data: {
        code: coupon.code,
        discountType: coupon.discountType,
        discountValue: coupon.discountValue,
        discountAmount,
        finalAmount,
      },
    });
  } catch (err) {
    next(err);
  }
};

const getCoupons = async (_req, res, next) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: coupons.length,
      data: coupons,
    });
  } catch (err) {
    next(err);
  }
};

const createCoupon = async (req, res, next) => {
  try {
    const {
      code,
      discountType = 'percentage',
      discountValue,
      minOrderAmount = 0,
      maxDiscount = null,
      expiresAt,
      isActive = true,
    } = req.body;

    if (!code || discountValue === undefined || !expiresAt) {
      return res.status(400).json({
        success: false,
        message: 'code, discountValue, and expiresAt are required',
      });
    }

    const coupon = await Coupon.create({
      code: String(code).trim().toUpperCase(),
      discountType,
      discountValue,
      minOrderAmount,
      maxDiscount,
      expiresAt: new Date(expiresAt),
      isActive,
    });

    res.status(201).json({
      success: true,
      message: 'Coupon created successfully',
      data: coupon,
    });
  } catch (err) {
    next(err);
  }
};

const deleteCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.findByIdAndDelete(req.params.id);
    if (!coupon) {
      return res.status(404).json({
        success: false,
        message: 'Coupon not found',
      });
    }

    res.json({
      success: true,
      message: 'Coupon deleted successfully',
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  evaluateCoupon,
  validateCoupon,
  getCoupons,
  createCoupon,
  deleteCoupon,
};
