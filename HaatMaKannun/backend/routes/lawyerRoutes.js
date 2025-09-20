import express from "express";
import { getLawyers, addLawyer } from "../controllers/lawyerController.js";

const router = express.Router();

// Get all lawyers
router.get("/", getLawyers);

// Add a new lawyer
router.post("/", addLawyer);

export default router;
