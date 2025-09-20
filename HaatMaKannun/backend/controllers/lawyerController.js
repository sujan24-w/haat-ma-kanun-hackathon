import Lawyer from "../models/Lawyer.js";

// Get all lawyers
export const getLawyers = async (req, res) => {
  try {
    const lawyers = await Lawyer.find();
    res.json(lawyers);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Add a new lawyer
export const addLawyer = async (req, res) => {
  try {
    const newLawyer = new Lawyer(req.body);
    const savedLawyer = await newLawyer.save();
    res.status(201).json(savedLawyer);
  } catch (error) {
    res.status(400).json({ message: "Invalid data", error });
  }
};
