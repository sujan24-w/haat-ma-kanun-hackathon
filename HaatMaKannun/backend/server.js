// backend/server.js
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

// Routes
import authRoutes from "./routes/auth.js";
import messagesRouter from "./routes/messages.js";
import lawyerRoutes from "./routes/lawyerRoutes.js";

// Middleware
import authMiddleware from "./middlewares/auth.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors()); // Allow cross-origin requests (frontend on different port)
app.use(express.json()); // Parse JSON requests

console.log("mongo", process.env.MONGO_URI);
// Routes
app.use("/api/auth", authRoutes); // Registration & login
app.use("/api/messages", messagesRouter); // Messages & comments
app.use("/api/lawyers", lawyerRoutes); // Lawyer related routes (approve/pending)

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
