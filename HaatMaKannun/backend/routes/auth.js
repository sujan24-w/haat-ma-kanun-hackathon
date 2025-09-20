import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import adminAuth from '../middlewares/adminAuth.js';
import { loginUser } from '../controllers/userController.js';
import { uncountables } from 'mongoose/lib/helpers/pluralize.js';
const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  const {email, username, password, role } = req.body;

  try {
    const existingUser = await User.findOne({ email: email });

    if (existingUser) {return res.status(400).json({ error: "User already exists" });}

    const isApproved = role === 'lawyer' ? false : true;
    const newUser = new User({  username,email, password, role, approved : isApproved });
    await newUser.save();

    const token = jwt.sign({ id: newUser._id, role: newUser.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

    return res.status(201).json({
      user: { username: newUser.username, email: newUser.email, role: newUser.role, approved: newUser.approved },
      token,
      message: role === 'lawyer' ? "Registered. Waiting for admin approval" : "User registered successfully"
    });
  } catch (err) {
    res.status(500).json({ error: "server error", err });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "Invalid credentials: user not found" });

    if (user.role === 'lawyer' && !user.approved) 
      return res.status(403).json({ error: "Lawyer registration pending admin approval" });

    const isMatch = await bcrypt.compare(password, user.password);
    console.log("user", user)
    console.log("pass", password)
    console.log("pass comapre", isMatch)
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

   return res.json({
      user: {
        username: user.username,
        email: user.email,
        role: user.role,
        approved: user.approved,
      },
      token,
      message: "Login successful",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Admin endpoints
router.get('/pending-lawyers', adminAuth, async (req, res) => {
  const lawyers = await User.find({ role: 'lawyer', approved: false });
  res.json(lawyers);
});

router.post('/approve-lawyer/:id', adminAuth, async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, { approved: true });
  res.json({ message: "Lawyer approved successfully" });
});

export default router;
