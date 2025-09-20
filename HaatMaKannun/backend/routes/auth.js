import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import adminAuth from '../middlewares/adminAuth.js';

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  const { username, password, role } = req.body;
  try {
    const existingUser = await User.findOne({ username });
    if (existingUser) return res.status(400).json({ msg: "User already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const isApproved = role === 'lawyer' ? false : true;
    const newUser = new User({ username, password: hashedPassword, role, isApproved });
    await newUser.save();

    res.status(201).json({
      msg: role === 'lawyer' ? "Registered. Waiting for admin approval" : "User registered successfully"
    });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    if (user.role === 'lawyer' && !user.isApproved) 
      return res.status(403).json({ msg: "Lawyer registration pending admin approval" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.json({ token, username: user.username, role: user.role });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Admin endpoints
router.get('/pending-lawyers', adminAuth, async (req, res) => {
  const lawyers = await User.find({ role: 'lawyer', isApproved: false });
  res.json(lawyers);
});

router.post('/approve-lawyer/:id', adminAuth, async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, { isApproved: true });
  res.json({ msg: "Lawyer approved successfully" });
});

export default router;
