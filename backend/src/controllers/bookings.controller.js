import { connectDB } from "../lib/db.js";

/* ===========================================================
   USER — GET ALL BOOKINGS
   =========================================================== */
export const getBookings = async (req, res) => {
  try {
    const user_id = req.user.user_id;

    const connection = await connectDB.getConnection();

    const [bookings] = await connection.execute(
      `
      SELECT
        b.booking_id,
        b.listing_id,
        b.guestsNo,
        b.booking_status,
        b.check_in_date,
        b.check_out_date,
        b.price,
        l.title,
        l.description,
        l.city,
        l.propertyType,
        l.guest_capacity,
        l.beds,
        l.baths,
        l.amenities,
        l.images,
        (SELECT AVG(r.rating) FROM reviews r WHERE r.listing_id = l.listing_id) AS avg_rating,
        (SELECT COUNT(r.review_id) FROM reviews r WHERE r.listing_id = l.listing_id) AS total_reviews
      FROM bookings b
      JOIN listings l ON b.listing_id = l.listing_id
      WHERE b.user_id = ?
      ORDER BY b.check_in_date DESC
      `,
      [user_id]
    );

    connection.release();
    return res.json(bookings);
  } catch (err) {
    console.error("Error fetching bookings:", err);
    return res.status(500).json({ error: "Failed to fetch bookings" });
  }
};

/* ===========================================================
   USER — CANCEL BOOKING
   =========================================================== */
export const cancelBooking = async (req, res) => {
  try {
    const bookingId = req.params.bookingId;
    const userId = req.user.user_id;

    const connection = await connectDB.getConnection();

    // verify user owns booking
    const [rows] = await connection.execute(
      "SELECT * FROM bookings WHERE booking_id = ? AND user_id = ?",
      [bookingId, userId]
    );

    if (rows.length === 0) {
      connection.release();
      return res
        .status(404)
        .json({ error: "Booking not found or not yours" });
    }

    await connection.execute(
      "DELETE FROM bookings WHERE booking_id = ?",
      [bookingId]
    );

    connection.release();
    return res.json({ message: "Booking deleted" });
  } catch (err) {
    console.error("Error cancelling booking:", err);
    return res.status(500).json({ error: "Failed to cancel booking" });
  }
};

/* ===========================================================
   USER — CONFIRM BOOKING
   =========================================================== */
export const confirmBooking = async (req, res) => {
  try {
    const user_id = req.user.user_id;
    const { listing_id, guests, check_in, check_out, price } = req.body;

    if (!listing_id || !check_in || !check_out || !price) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const connection = await connectDB.getConnection();

    const [result] = await connection.execute(
      `
      INSERT INTO bookings
      (user_id, listing_id, guestsNo, booking_status, check_in_date, check_out_date, price)
      VALUES (?, ?, ?, 'UPCOMING', ?, ?, ?)
      `,
      [user_id, listing_id, guests, check_in, check_out, price]
    );

    connection.release();

    return res.json({
      booking_id: result.insertId,
      message: "Booking created successfully",
    });
  } catch (err) {
    console.error("Error confirming booking:", err);
    return res.status(500).json({ error: "Failed to confirm booking" });
  }
};

/* ===========================================================
   ADMIN — GET ALL *UPCOMING* BOOKINGS (NO DUPLICATES)
   =========================================================== */
export const getAllBookingsAdmin = async (req, res) => {
  try {
    const connection = await connectDB.getConnection();

    const [rows] = await connection.query(
      `
      SELECT DISTINCT
        b.booking_id,
        b.user_id,  
        u.first_name AS user_first_name,
        u.last_name AS user_last_name,
        u.avatar AS user_avatar,

        l.host_id,
        h.first_name AS host_first_name,
        h.last_name AS host_last_name,
        h.avatar AS host_avatar,

        l.title,
        l.city,
        l.propertyType,
        l.beds,
        l.baths,
        l.guest_capacity,
        l.amenities,
        l.images,

        b.guestsNo,
        b.check_in_date,
        b.check_out_date,
        l.listing_id,

        -- Ratings
        (SELECT AVG(r.rating)
         FROM reviews r
         WHERE r.listing_id = l.listing_id) AS avg_rating,

        (SELECT COUNT(r.review_id)
         FROM reviews r
         WHERE r.listing_id = l.listing_id) AS total_reviews

      FROM bookings b
      JOIN listings l ON b.listing_id = l.listing_id
      JOIN users u ON b.user_id = u.user_id     -- Guest
      JOIN users h ON l.host_id = h.user_id     -- Host

      -- ONLY upcoming bookings
      WHERE b.booking_status = 'UPCOMING'

      ORDER BY b.check_in_date DESC;
      `
    );

    connection.release();
    return res.json(rows);

  } catch (err) {
    console.error("Admin fetch bookings error:", err);
    return res.status(500).json({ error: "Failed to fetch admin bookings" });
  }
};

/* ===========================================================
   ADMIN — CANCEL BOOKING
   =========================================================== */
export const adminCancelBooking = async (req, res) => {
  const { bookingId } = req.params;

  try {
    const connection = await connectDB.getConnection();

    const [result] = await connection.execute(
      `
      DELETE FROM bookings
      WHERE booking_id = ?
        AND booking_status = 'UPCOMING'
      `,
      [bookingId]
    );

    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Booking not found or cannot be cancelled",
      });
    }

    return res.json({ message: "Booking cancelled successfully" });
  } catch (err) {
    console.error("Admin error cancelling booking:", err);
    return res.status(500).json({ message: "Failed to cancel booking" });
  }
};
