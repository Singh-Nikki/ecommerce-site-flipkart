// server/routes/cartRoutes.js
const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');             // Cart model
const authMiddleware = require('../middleware/auth'); // JWT auth middleware

// POST /api/cart (for adding or updating quantity)
router.post('/', authMiddleware, async (req, res) => {
  const { productId, quantity = 1, cartId, delta } = req.body;
  const userId = req.user.id;

  try {
    if (cartId && delta) {
      const item = await Cart.findOne({ _id: cartId, user: userId });
      if (!item) return res.status(404).json({ error: 'Item not found' });
      item.quantity = Math.max(1, item.quantity + delta);
      await item.save();
      return res.status(200).json({ message: 'Quantity updated' });
    }

    if (!productId) return res.status(400).json({ error: 'Missing productId' });

    const existing = await Cart.findOne({ user: userId, product: productId });

    if (existing) {
      existing.quantity += quantity;
      await existing.save();
    } else {
      await Cart.create({ user: userId, product: productId, quantity });
    }

    res.status(200).json({ message: 'Added to cart' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});



// Get all items in user's cart
router.get('/', authMiddleware, async (req, res) => {
  try {
    const userId = req.user._id;

    const cartItems = await Cart.find({ user: userId, savedForLater: false }).populate('product');
    const savedItems = await Cart.find({ user: userId, savedForLater: true }).populate('product');

    res.json({ cart: cartItems, saved: savedItems });
  } catch (err) {
    console.error('Cart fetch error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});


// Remove a cart item
router.delete('/:cartId', authMiddleware, async (req, res) => {
  try {
    const { cartId } = req.params;
    const userId = req.user._id;

    const deleted = await Cart.findOneAndDelete({ _id: cartId, user: userId });
    if (!deleted) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    res.json({ message: 'Item removed from cart' });
  } catch (err) {
    console.error('Cart delete error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Save an item for later
router.patch('/saveForLater/:id', authMiddleware, async (req, res) => {
  try {
    const item = await Cart.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { savedForLater: true },
      { new: true }
    );
    if (!item) return res.status(404).json({ error: 'Item not found' });
    res.json({ message: 'Item saved for later' });
  } catch (err) {
    console.error('Save for later error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Move saved item back to cart
router.patch('/moveToCart/:id', authMiddleware, async (req, res) => {
  try {
    const item = await Cart.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { savedForLater: false },
      { new: true }
    );
    if (!item) return res.status(404).json({ error: 'Item not found' });
    res.json({ message: 'Item moved to cart' });
  } catch (err) {
    console.error('Move to cart error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/clear', authMiddleware, async (req, res) => {
  try {
    const userId = req.user._id;  // ✅ FIXED from req.user.id
    const result = await Cart.deleteMany({ user: userId });

    console.log("Cart cleared, deleted count:", result.deletedCount);
    res.json({ message: "Cart cleared successfully" });
  } catch (err) {
    console.error("Cart clear error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});


module.exports = router;
