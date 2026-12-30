const express = require('express');
const { protect, requireAdmin } = require('../middleware/auth');
const {
  getProducts,
  getProductById,
  createProduct,
} = require('../controllers/productController');
const {
  getProductReviews,
  upsertProductReview,
  deleteProductReview,
} = require('../controllers/reviewController');

const router = express.Router();

router.get('/', getProducts);
router.get('/:productId/reviews', getProductReviews);
router.post('/:productId/reviews', protect, upsertProductReview);
router.delete('/:productId/reviews', protect, deleteProductReview);
router.get('/:id', getProductById);
router.post('/', protect, requireAdmin, createProduct);

module.exports = router;
