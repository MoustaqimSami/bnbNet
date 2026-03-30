import express from "express";
import { getHostInfo } from "../controllers/host.controller.js";

const router = express.Router();

router.get("/:hostId", getHostInfo);

export default router;