import { connectDB } from "../lib/db.js";

export const getHostInfo = async (req, res) => {
  try {
    const { hostId } = req.params;

    const connection = await connectDB.getConnection();

    const [rows] = await connection.execute(`
      SELECT 
        u.user_id,
        u.first_name,
        u.last_name,
        u.about_me,
        u.avatar,
        u.created_at,
        u.status,
        u.role,
        (
          SELECT COUNT(*) 
          FROM reviews r 
          JOIN listings l ON r.listing_id = l.listing_id
          WHERE l.host_id = u.user_id
        ) AS reviewCount,
        (
          SELECT AVG(r.rating)
          FROM reviews r
          JOIN listings l ON r.listing_id = l.listing_id
          WHERE l.host_id = u.user_id
        ) AS rating
      FROM users u
      WHERE u.user_id = ?
    `, [hostId]);

    connection.release();

    if (rows.length === 0) {
      return res.status(404).json({ error: "Host not found" });
    }

    return res.json(rows[0]);
  } catch (err) {
    console.error("Error fetching host info:", err);
    res.status(500).json({ error: "Failed to fetch host info" });
  }
};
