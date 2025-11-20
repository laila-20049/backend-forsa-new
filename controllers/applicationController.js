// controllers/applicationController.js
import Application from "../models/Application.js";
import Job from "../models/Job.js";

export const applyToJob = async (req, res) => {
  try {
    const userId = req.user.id;
    const { jobId, message, cvUrl } = req.body;
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });

    const existing = await Application.findOne({ job: jobId, user: userId });
    if (existing) return res.status(400).json({ message: "Already applied" });

    const app = await Application.create({ job: jobId, user: userId, message, cvUrl });
    res.status(201).json(app);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getApplicationsForCompany = async (req, res) => {
  try {
    // company route: only company can call
    const companyId = req.user.id;
    const jobs = await Job.find({ company: companyId });
    const jobIds = jobs.map(j => j._id);
    const apps = await Application.find({ job: { $in: jobIds } }).populate("job").populate("user", "name email");
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
