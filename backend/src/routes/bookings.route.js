import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { getBookings, cancelBooking, confirmBooking, getAllBookingsAdmin, adminCancelBooking  } from "../controllers/bookings.controller.js";

const router = express.Router();

// Protect all booking routes
router.use(authMiddleware);

// Get all bookings for logged-in user
router.get("/", getBookings);

// Cancel a booking for a logged in user
router.delete("/:bookingId", cancelBooking);

// confirm a booking for a logged in user
router.post("/confirm", confirmBooking);

// Get all upcoming bookings (admin)
router.get("/admin/all", getAllBookingsAdmin);

// admin delete booking
router.delete("/admin/:bookingId", adminCancelBooking);

export default router;