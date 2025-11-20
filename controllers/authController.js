// controllers/authController.js
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Company from "../models/Company.js";
import dotenv from "dotenv";
dotenv.config();

const signToken = (payload) => jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "7d" });

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const Model = role === "company" ? Company : User;
    const exists = await Model.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email exists" });

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const newDoc = await Model.create({ name, email, password: hash, ...(role === "company" ? {} : {}) });
    const token = signToken({ id: newDoc._id, role: role || "user" });
    res.json({ token, user: newDoc });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    const Model = role === "company" ? Company : User;
    const doc = await Model.findOne({ email });
    if (!doc) return res.status(400).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, doc.password);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });

    const token = signToken({ id: doc._id, role: role === "company" ? "company" : "user" });
    res.json({ token, user: doc });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
