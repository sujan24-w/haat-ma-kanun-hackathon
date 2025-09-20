import mongoose from "mongoose";
import dotenv from "dotenv";
import Lawyer from "./models/Lawyer.js";

dotenv.config();

const lawyers = [
  {
    name: "Sujan Panthi",
    role: "Senior Lawyer",
    description: "Specializes in civil law and property cases",
    rating: 4.5,
    phone: "9800000000",
    email: "sujan@example.com",
    imageURL: "https://randomuser.me/api/portraits/men/1.jpg"
  },
  {
    name: "Anjali Shrestha",
    role: "Law Expert",
    description: "Focuses on corporate law and contracts",
    rating: 4.7,
    phone: "9811111111",
    email: "anjali@example.com",
    imageURL: "https://randomuser.me/api/portraits/women/2.jpg"
  },
  {
    name: "Ramesh Thapa",
    role: "Advocate",
    description: "Handles criminal defense and litigation",
    rating: 4.3,
    phone: "9822222222",
    email: "ramesh@example.com",
    imageURL: "https://randomuser.me/api/portraits/men/3.jpg"
  },
  {
    name: "Priya Koirala",
    role: "Junior Lawyer",
    description: "Assists in family law and divorce cases",
    rating: 4.2,
    phone: "9833333333",
    email: "priya@example.com",
    imageURL: "https://randomuser.me/api/portraits/women/4.jpg"
  },
  {
    name: "Bikram Singh",
    role: "Legal Advisor",
    description: "Corporate law and compliance specialist",
    rating: 4.6,
    phone: "9844444444",
    email: "bikram@example.com",
    imageURL: "https://randomuser.me/api/portraits/men/5.jpg"
  },
  {
    name: "Sita Lama",
    role: "Law Consultant",
    description: "Specializes in labor law and employee rights",
    rating: 4.4,
    phone: "9855555555",
    email: "sita@example.com",
    imageURL: "https://randomuser.me/api/portraits/women/6.jpg"
  },
  {
    name: "Rajan Maharjan",
    role: "Senior Advocate",
    description: "Criminal law and high-profile litigation",
    rating: 4.8,
    phone: "9866666666",
    email: "rajan@example.com",
    imageURL: "https://randomuser.me/api/portraits/men/7.jpg"
  }
];


mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(async () => {
  await Lawyer.deleteMany({}); // optional: clear previous data
  await Lawyer.insertMany(lawyers);
  console.log("Lawyers data seeded!");
  mongoose.connection.close();
}).catch(err => console.log(err));
