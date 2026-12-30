const express = require('express');
const { protect } = require('../middleware/auth');
const { deleteReviewById } = require('../controllers/reviewController');

const router = express.Router();

router.delete('/:reviewId', protect, deleteReviewById);

module.exports = router;
