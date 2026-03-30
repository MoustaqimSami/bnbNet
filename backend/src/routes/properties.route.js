import express from "express";
import { getProperties, getMonthlyEarnings } from "../controllers/properties.controller.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/:id", getProperties);

router.get("/earnings/:id", getMonthlyEarnings)

export default router;
