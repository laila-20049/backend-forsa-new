// routes/applications.js
import express from "express";
import { applyToJob, getApplicationsForCompany } from "../controllers/applicationController.js";
import { protect } from "../middleware/auth.js";
const router = express.Router();

router.post("/", protect("user"), applyToJob);
router.get("/company", protect("company"), getApplicationsForCompany);

export default router;
