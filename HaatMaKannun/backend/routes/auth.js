import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import adminAuth from '../middlewares/adminAuth.js';

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  const {email, username, password, role } = req.body;
  console.log( req.body)
  try {
    const existingUser = await User.findOne({ email: email });
    console.log("debug user", existingUser)
    if (existingUser) {return res.status(400).json({ error: "User already exists" });}

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const isApproved = role === 'lawyer' ? false : true;
    console.log( username,email,  hashedPassword, role, isApproved)
    const newUser = new User({  username,email, password: hashedPassword, role, approved : isApproved });
    await newUser.save();

     res.status(201).json({
      user: { username: newUser.username, email: newUser.email, role: newUser.role, approved: newUser.approved },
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
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

   res.json({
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
  const lawyers = await User.find({ role: 'lawyer', isApproved: false });
  res.json(lawyers);
});

router.post('/approve-lawyer/:id', adminAuth, async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, { isApproved: true });
  res.json({ message: "Lawyer approved successfully" });
});

export default router;
