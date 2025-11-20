// models/Company.js
import mongoose from "mongoose";

const CompanySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  bio: { type: String },
  logoUrl: { type: String }, // optional
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Company", CompanySchema);
