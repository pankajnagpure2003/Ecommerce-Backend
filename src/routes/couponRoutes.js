const express = require('express');
const { protect, requireAdmin } = require('../middleware/auth');
const {
  validateCoupon,
  getCoupons,
  createCoupon,
  deleteCoupon,
} = require('../controllers/couponController');

const router = express.Router();

router.post('/validate', protect, validateCoupon);
router.get('/', protect, requireAdmin, getCoupons);
router.post('/', protect, requireAdmin, createCoupon);
router.delete('/:id', protect, requireAdmin, deleteCoupon);

module.exports = router;
