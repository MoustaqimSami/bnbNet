import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { isListingOwner } from "../middleware/isListingOwner.js";
import {
  addListing,
  editListing,
  removeListing,
} from "../controllers/handleListing.controller.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

// Protect ALL favorites routes
router.use(authMiddleware);

// Add listing
router.post("/new", addListing);

router.put("/:id",isListingOwner, editListing);

router.delete("/:id",isListingOwner, removeListing);

// Upload image
router.post("/upload-image", upload.single("image"), (req, res) => {
  try {
    // req.file.path is provided by CloudinaryStorage → Cloudinary URL
    return res.json({
      url: req.file.path,
    });
  } catch (err) {
    console.error("Cloudinary upload failed:", err);
    res.status(500).json({ error: "Upload failed" });
  }
});

export default router;
