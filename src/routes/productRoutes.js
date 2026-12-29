const express = require('express');
const { protect, requireAdmin } = require('../middleware/auth');
const {
  getProducts,
  getProductById,
  createProduct,
} = require('../controllers/productController');

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', protect, requireAdmin, createProduct);

module.exports = router;
