import express from "express";
import Message from "../models/Message.js";
import authMiddleware from "../middlewares/auth.js"; // correct path

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const messages = await Message.find().populate("author").populate("comments.author");
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", authMiddleware, async (req, res) => {
  try {
    const { content } = req.body;
    if (!content) return res.status(400).json({ error: "Message is required" });

    const message = new Message({
      author: req.user.id,
      content,
    });

    await message.save();
    const populatedMessage = await message.populate("author");
    res.status(201).json(populatedMessage);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
