const Cart = require('../models/Cart');
const Product = require('../models/Product');

const getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate(
      'items.product',
      'name slug price discountPrice images stock'
    );

    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [], totalPrice: 0 });
    }

    res.json({
      success: true,
      data: cart,
    });
  } catch (err) {
    next(err);
  }
};

const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;
    if (!productId || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: 'Valid productId and quantity (>= 1) are required',
      });
    }

    const product = await Product.findOne({ _id: productId, isActive: true });
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    const effectivePrice = product.discountPrice ?? product.price;

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += Number(quantity);
      existingItem.price = effectivePrice;
    } else {
      cart.items.push({
        product: product._id,
        quantity: Number(quantity),
        price: effectivePrice,
      });
    }

    cart.recalculateTotal();
    await cart.save();
    await cart.populate(
      'items.product',
      'name slug price discountPrice images stock'
    );

    res.json({
      success: true,
      message: 'Item added to cart',
      data: cart,
    });
  } catch (err) {
    next(err);
  }
};

const updateCartItem = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    if (!productId || quantity === undefined) {
      return res.status(400).json({
        success: false,
        message: 'productId and quantity are required',
      });
    }

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found',
      });
    }

    if (Number(quantity) <= 0) {
      cart.items = cart.items.filter(
        (item) => item.product.toString() !== productId
      );
    } else {
      const item = cart.items.find((i) => i.product.toString() === productId);
      if (!item) {
        return res.status(404).json({
          success: false,
          message: 'Item not found in cart',
        });
      }
      item.quantity = Number(quantity);
    }

    cart.recalculateTotal();
    await cart.save();
    await cart.populate(
      'items.product',
      'name slug price discountPrice images stock'
    );

    res.json({
      success: true,
      message: 'Cart updated',
      data: cart,
    });
  } catch (err) {
    next(err);
  }
};

const removeFromCart = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found',
      });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );
    cart.recalculateTotal();
    await cart.save();

    res.json({
      success: true,
      message: 'Item removed from cart',
      data: cart,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
};
