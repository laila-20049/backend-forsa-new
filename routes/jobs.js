// routes/jobs.js
import express from "express";
import { createJob, getJobs, getJobById, deleteJob } from "../controllers/jobController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getJobs);
router.get("/:id", getJobById);
router.post("/", protect("company"), createJob); // only companies create jobs
router.delete("/:id", protect("company"), deleteJob);

export default router;
