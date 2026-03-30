import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import {
  submitReport,
  delistReport,
  getReportsForAdmin,
  getReportById,
  updateReportStatus,
} from "../controllers/reports.controller.js";

const router = express.Router();

// Protect all report routes
router.use(authMiddleware);

// Admin fetch
router.get("/admin", getReportsForAdmin);
router.get("/admin/:ticketNo", getReportById);

// Submit a report
router.post("/", submitReport);

// Update status (admin)
router.patch("/status", updateReportStatus);

// Delete/cancel a report (admin/host maybe)
router.delete("/", delistReport);

export default router;
