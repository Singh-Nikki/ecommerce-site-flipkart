const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(' ')[1];

    if (!token) return res.status(401).json({ message: 'No token provided' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Option A: Just attach ID
    // req.user = { id: decoded.id };

    // Option B: Attach full user object (excluding password)
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) return res.status(404).json({ message: 'User not found' });

    next();
  } catch (err) {
    console.error('Auth middleware error:', err);
    return res.status(401).json({ message: 'Authentication failed' });
  }
};
