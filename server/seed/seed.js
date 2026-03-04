const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await Product.deleteMany(); // Clear old data

    const products = [
      {
        name: 'OnePlus Earbuds',
        price: 2499,
        image: '/images/earbuds.jpg',
        category: 'Electronics',
        description: 'High quality earbuds for immersive sound.'
      },
      {
        name: 'Canon DSLR Camera',
        price: 14999,
        image: '/images/camera.jpg',
        category: 'Electronics',
        description: 'Capture moments in stunning clarity.'
      },
      {
        name: 'HP Ink Tank Printer',
        price: 6999,
        image: '/images/printer.jpg',
        category: 'Electronics',
        description: 'Efficient printing with vibrant color output.'
      }
    ];

    await Product.insertMany(products);
    console.log('Sample products added ✅');
    process.exit();
  })
  .catch(err => console.log(err));
