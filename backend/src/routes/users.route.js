import express from "express";
import { authMiddleware } from "../middleware/auth.js";

import {
  getAllUsersForAdmin,
  banUserByAdmin,
  updateProfile,
  getProfile,
  changePassword,
  deleteCurrentUser,
  getProfileByID,
} from "../controllers/users.controller.js";

const router = express.Router();
router.use(authMiddleware);

// admin endpoints
router.get("/admin/all", getAllUsersForAdmin);
router.delete("/admin/:userId", banUserByAdmin);
router.put("/profile", updateProfile);
router.get("/profile", getProfile);
router.get("/profile/:id", getProfileByID)
router.put("/change-password", changePassword);
router.delete("/profile", deleteCurrentUser);


export default router;
