import express from "express";
import { getReviewsByListing, createReview , getReviewsByHost } from "../controllers/reviews.controller.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.get("/by-listing", getReviewsByListing);
router.get("/by-host/:hostId", getReviewsByHost);

router.use(authMiddleware)
router.post("/", createReview);

export default router;
