import mongoose from "mongoose";

const lawyerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  description: { type: String },
  rating: { type: Number, default: 0 },
  phone: { type: String },
  email: { type: String },
  imageURL: { type: String }
}, { timestamps: true });

const Lawyer = mongoose.model("Lawyer", lawyerSchema);
export default Lawyer;
