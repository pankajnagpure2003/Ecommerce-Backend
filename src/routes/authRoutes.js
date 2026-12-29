const express = require('express');
const {
  register,
  verifyEmail,
  resendVerification,
  login,
} = require('../controllers/authController');

const router = express.Router();

router.post('/register', register);
router.get('/verify-email/:token', verifyEmail);
router.post('/verify-email', verifyEmail);
router.post('/resend-verification', resendVerification);
router.post('/login', login);

module.exports = router;
