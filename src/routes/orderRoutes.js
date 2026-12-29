const express = require('express');
const { protect } = require('../middleware/auth');
const {
  createOrder,
  getMyOrders,
  getOrderById,
} = require('../controllers/orderController');

const router = express.Router();

router.use(protect);
router.post('/', createOrder);
router.get('/my-orders', getMyOrders);
router.get('/:id', getOrderById);

module.exports = router;
