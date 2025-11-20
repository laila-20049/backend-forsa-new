// utils/seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import { connectDB } from "../config/db.js";
import Company from "../models/Company.js";
import Job from "../models/Job.js";
dotenv.config();

const run = async () => {
  await connectDB();
  await Company.deleteMany();
  await Job.deleteMany();

  const c = await Company.create({ name: "TechMaroc", email: "company@forsa.test", password: "123456" });
  const job1 = await Job.create({ title: "Dev React", description: "React dev 1 an", company: c._id, companyName: c.name, type: "CDI", location: "Casablanca" });

  console.log("Seed finished");
  process.exit();
};

run();
