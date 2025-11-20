// models/Job.js
import mongoose from "mongoose";

const JobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  type: String,
  location: String,
  salary: String,
  company: { type: mongoose.Schema.Types.ObjectId, ref: "Company", required: true },
  companyName: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Job", JobSchema);
