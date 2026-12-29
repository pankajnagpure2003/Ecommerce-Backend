const Category = require('../models/Category');
const Product = require('../models/Product');

const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({
      displayOrder: 1,
      name: 1,
    });

    res.json({
      success: true,
      count: categories.length,
      data: categories,
    });
  } catch (err) {
    next(err);
  }
};

const getCategoryBySlug = async (req, res, next) => {
  try {
    const category = await Category.findOne({
      slug: req.params.slug.toLowerCase(),
      isActive: true,
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found',
      });
    }

    const products = await Product.find({
      category: category._id,
      isActive: true,
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: {
        category,
        products,
      },
    });
  } catch (err) {
    next(err);
  }
};

const createCategory = async (req, res, next) => {
  try {
    const { name, slug, description, image, displayOrder } = req.body;
    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Category name is required',
      });
    }

    const generatedSlug =
      slug ||
      name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

    const category = await Category.create({
      name,
      slug: generatedSlug,
      description: description || '',
      image: image || '',
      displayOrder: displayOrder ?? 0,
    });

    res.status(201).json({
      success: true,
      message: 'Category created',
      data: category,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getCategories,
  getCategoryBySlug,
  createCategory,
};
