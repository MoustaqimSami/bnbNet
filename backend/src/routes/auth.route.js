import express from "express";
import { signup, login, logout } from "../controllers/auth.controller.js";
import { authMiddleware } from "../middleware/auth.js";
const router = express.Router();

router.get("/me", authMiddleware, (req, res) => {
  res.json({ message: "Authorized!", user: req.user });
});

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

export default router;