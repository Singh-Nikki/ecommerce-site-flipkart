const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  brand: String,
  price: Number,
  image: String,
  images: [String],  // <-- ✅ Add this line
  rating: {
    type: Number,
    default: 0,
  },
  reviews: {
    type: Number,
    default: 0,
  },
  reviewCount: {
    type: Number,
    default: 0,
  },
  highlights: [String],
  deliveryTime: {
    type: String,
    default: '2-4 days',
  },
  category: {
    type: String,
  },
  subcategory: {
    type: String,
  }
});

module.exports = mongoose.model('Product', productSchema);
