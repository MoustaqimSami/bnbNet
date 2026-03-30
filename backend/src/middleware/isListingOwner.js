import { connectDB } from "../lib/db.js";

export async function isListingOwner(req, res, next) {
  try {
    const listingId = req.params.id;
    const userId = req.user.user_id; // from authMiddleware

    const connection = await connectDB.getConnection();

    const [rows] = await connection.query(
      "SELECT host_id FROM listings WHERE listing_id = ?",
      [listingId]
    );

    connection.release();

    if (rows.length === 0)
      return res.status(404).json({ error: "Listing not found" });

    const hostId = rows[0].host_id;

    // Allow admin full access if you want
    if (req.user.role === "Admin") return next();

    // User must be the host of this listing  
    if (hostId !== userId)
      return res.status(403).json({ error: "Forbidden: Not listing owner" });

    next();
  } catch (err) {
    return res.status(500).json({ error: "Ownership check failed" });
  }
}
