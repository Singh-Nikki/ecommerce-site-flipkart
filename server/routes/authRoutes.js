const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const { registerUser, loginUser } = require('../controllers/authController');

// Signup and login routes (moved to controller)
router.post('/signup', registerUser);
router.post('/login', loginUser);

// OTP route
router.post('/request-otp', async (req, res) => {
  const { email } = req.body;

  // Generate random 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000);

  console.log(`Generated OTP for ${email}: ${otp}`);

  // Configure nodemailer
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "your@gmail.com",          // Replace with your email
      pass: "your-app-password"        // Use an App Password, NOT your Gmail password
    }
  });

  const mailOptions = {
    from: "your@gmail.com",
    to: email,
    subject: "Your OTP for Flipkart Clone",
    text: `Your OTP is ${otp}. It will expire in 5 minutes.`
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ message: "OTP sent successfully" });
  } catch (err) {
    console.error("Error sending OTP:", err);
    res.status(500).json({ message: "Failed to send OTP" });
  }
});
router.post("/signup", async (req, res) => {
  const { email, name, password } = req.body;

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email is already registered." });
    }

    // Save new user
    const newUser = new User({ email, name, password });
    await newUser.save();

    // Respond with success
    return res.status(201).json({ message: "User registered successfully." });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

module.exports = router;
