const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Product = require('../models/Product');
const Wishlist = require('../models/Wishlist');

// Add to wishlist
router.post('/wishlist', auth, async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId } = req.body;

    if (!productId) return res.status(400).json({ message: "Product ID is required" });

    await Wishlist.create({ user: userId, product: productId });

    res.status(201).json({ message: "Added to wishlist" });
  } catch (err) {
    console.error("Wishlist error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Get wishlist items
router.get('/wishlist', auth, async (req, res) => {
  try {
    const wishlist = await Wishlist.find({ user: req.user._id }).populate('product');
    const products = wishlist.map(item => item.product);
    res.json(products);
  } catch (err) {
    console.error("Wishlist fetch error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Fix: DELETE should include /wishlist path
router.delete('/wishlist/:productId', auth, async (req, res) => {
  try {
    const userId = req.user._id;
    const productId = req.params.productId;

    const deleted = await Wishlist.findOneAndDelete({ user: userId, product: productId });

    if (!deleted) {
      return res.status(404).json({ message: "Item not found in wishlist" });
    }

    res.json({ message: "Item removed from wishlist" });
  } catch (err) {
    console.error("Remove wishlist error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
