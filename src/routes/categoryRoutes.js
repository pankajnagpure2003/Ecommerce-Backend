const express = require('express');
const { protect, requireAdmin } = require('../middleware/auth');
const {
  getCategories,
  getCategoryBySlug,
  createCategory,
} = require('../controllers/categoryController');

const router = express.Router();

router.get('/', getCategories);
router.get('/:slug', getCategoryBySlug);
router.post('/', protect, requireAdmin, createCategory);

module.exports = router;
