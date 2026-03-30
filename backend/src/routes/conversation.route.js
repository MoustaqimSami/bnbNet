// routes/conversation.route.js
import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import {
  startConversation,
  getConversations,
  getMessages,
  sendMessage
} from "../controllers/conversation.controller.js";

const router = express.Router();

router.use(authMiddleware);

// Start a conversation
router.post("/start", startConversation);

// Get all conversations for logged-in user
router.get("/", getConversations);

// Get messages for a conversation
router.get("/:id/messages", getMessages);

// Send a message
router.post("/:id/messages", sendMessage);

export default router;
