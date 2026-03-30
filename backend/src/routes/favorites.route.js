import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import {
  addFavorite,
  removeFavorite,
  getFavorites
} from "../controllers/favorites.controller.js";

const router = express.Router();

// Protect ALL favorites routes
router.use(authMiddleware);

// Add favorite
router.post("/", addFavorite);

// Remove favorite
router.delete("/", removeFavorite);

// Get favorites of logged-in user
router.get("/", getFavorites);

export default router;
