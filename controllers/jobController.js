// controllers/jobController.js
import Job from "../models/Job.js";
import Company from "../models/Company.js";

export const createJob = async (req, res) => {
  try {
    const { title, description, type, location, salary } = req.body;
    const companyId = req.user.id;
    const company = await Company.findById(companyId);
    if (!company) return res.status(404).json({ message: "Company not found" });

    const job = await Job.create({
      title,
      description,
      type,
      location,
      salary,
      company: company._id,
      companyName: company.name
    });

    res.status(201).json(job);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().populate("company", "name email");
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate("company", "name email");
    if (!job) return res.status(404).json({ message: "Not found" });
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Not found" });
    if (String(job.company) !== req.user.id) return res.status(403).json({ message: "Forbidden" });
    await job.remove();
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
