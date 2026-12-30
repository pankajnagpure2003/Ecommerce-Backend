const express = require('express');
const { protect, requireAdmin } = require('../middleware/auth');
const {
  getAdminStats,
  getAllOrders,
  updateOrderStatus,
} = require('../controllers/adminController');

const router = express.Router();

router.use(protect, requireAdmin);
router.get('/stats', getAdminStats);
router.get('/orders', getAllOrders);
router.patch('/orders/:id/status', updateOrderStatus);

module.exports = router;
