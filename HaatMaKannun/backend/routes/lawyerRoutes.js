import express from "express";
import { getAllLawyers } from "../controllers/lawyerController.js";

const router = express.Router();

router.get("/", getAllLawyers);

export default router;
