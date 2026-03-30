import { connectDB } from "../lib/db.js";

export const getReviewsByListing = async (req, res) => {
  try {
    const { listingId } = req.query;
    if (!listingId) {
      return res.status(400).json({ error: "listingId is required" });
    }

    const connection = await connectDB.getConnection();

    const [rows] = await connection.execute(`
      SELECT 
        r.review_id,
        r.rating,
        r.reviewText,
        r.reviewedOn,
        u.first_name,
        u.last_name,
        u.avatar
      FROM reviews r
      JOIN users u ON r.user_id = u.user_id
      WHERE r.listing_id = ?
      ORDER BY r.reviewedOn DESC;
    `, [listingId]);

    connection.release();

    return res.json(rows);
  } catch (err) {
    console.error("Error in getReviewsByListing:", err);
    return res.status(500).json({ error: "Failed to fetch reviews" });
  }
};

export const getReviewsByHost = async (req, res) => {
  try {
    const { hostId } = req.params;    

    if (!hostId) {
      return res.status(400).json({ error: "hostId is required" });
    }

    const connection = await connectDB.getConnection();

    const [rows] = await connection.execute(
      `
      SELECT 
        r.review_id,
        r.rating,
        r.reviewText,
        r.reviewedOn,
        u.first_name,
        u.last_name,
        u.avatar,
        l.listing_id,
        l.title
      FROM reviews r
      JOIN listings l ON r.listing_id = l.listing_id
      JOIN users u   ON r.user_id    = u.user_id
      WHERE l.host_id = ?
      ORDER BY r.reviewedOn DESC;
      `,
      [hostId]
    );

    connection.release();

    return res.json(rows);
  } catch (err) {
    console.error("Error in getReviewsByHost:", err);
    return res.status(500).json({ error: "Failed to fetch reviews" });
  }
};

export const createReview = async (req, res) => {
  try {
    const { bookingId, listingId, rating, comment } = req.body;
    const userId = req.user.user_id;

    if (!bookingId || !listingId || !rating) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const connect = await connectDB.getConnection();

    //ensure booking belongs to logged-in user + is a past booking
    const [bookingRows] = await connect.execute(
      `
      SELECT *
      FROM bookings
      WHERE booking_id = ?
        AND user_id = ?
        AND check_out_date < NOW()
      `,
      [bookingId, userId]
    );

    if (bookingRows.length === 0) {
      connect.release();
      return res
        .status(403)
        .json({ error: "You cannot review this booking" });
    }

    //prevent duplicate review for same booking
    const [existing] = await connect.execute(
      `
      SELECT review_id
      FROM reviews
      WHERE user_id = ? AND listing_id = ?
      `,
      [userId, listingId]
    );

    if (existing.length > 0) {
      connect.release();
      return res.status(400).json({ error: "You already reviewed this listing" });
    }

    //insert review into DB
    await connect.execute(
      `
      INSERT INTO reviews (user_id, listing_id, rating, reviewText)
      VALUES (?, ?, ?, ?)
      `,
      [userId, listingId, rating, comment]
    );

    connect.release();
    return res.json({ success: true });
  } catch (err) {
    console.error("Error in createReview:", err);
    return res.status(500).json({ error: "Failed to submit review" });
  }
};
