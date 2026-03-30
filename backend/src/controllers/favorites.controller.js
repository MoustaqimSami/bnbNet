import { connectDB } from "../lib/db.js";

// Add new favorite
export const addFavorite = async (req, res) => {
  try {
    const user_id = req.user.user_id; // from JWT middleware
    const { listing_id } = req.body;

    if (!listing_id) {
      return res.status(400).json({ error: "Missing listing_id" });
    }

    const connection = await connectDB.getConnection();

    await connection.execute(
      `INSERT INTO favorites (user_id, listing_id)
       VALUES (?, ?)`,
      [user_id, listing_id]
    );

    connection.release();

    return res.status(201).json({ message: "Added to favorites" });

  } catch (err) {
    console.error("Error in addFavorite:", err);

    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ error: "Already in favorites" });
    }

    return res.status(500).json({ error: "Failed to add favorite" });
  }
};

// Remove a favorite
export const removeFavorite = async (req, res) => {
  try {
    const user_id = req.user.user_id; 
    const { listing_id } = req.body;

    if (!listing_id) {
      return res.status(400).json({ error: "Missing listing_id" });
    }

    const connection = await connectDB.getConnection();

    await connection.execute(
      `DELETE FROM favorites
       WHERE user_id = ? AND listing_id = ?`,
      [user_id, listing_id]
    );

    connection.release();

    return res.json({ message: "Removed from favorites" });

  } catch (err) {
    console.error("Error in removeFavorite:", err);
    return res.status(500).json({ error: "Failed to remove favorite" });
  }
};

// Get all favorites for logged-in user
export const getFavorites = async (req, res) => {
  try {
    const user_id = req.user.user_id; 

    const connection = await connectDB.getConnection();

    const [entries] = await connection.execute(
      `
      SELECT 
        f.favorite_id,
        l.listing_id,
        l.title,
        l.description,
        l.propertyType,
        l.beds,
        l.baths,
        l.amenities,
        l.price_per_night,
        l.images,
        (SELECT AVG(r.rating) FROM reviews r WHERE r.listing_id = l.listing_id) AS avg_rating,
        (SELECT COUNT(r.review_id) FROM reviews r WHERE r.listing_id = l.listing_id) AS total_reviews
      FROM favorites f
      JOIN listings l ON f.listing_id = l.listing_id
      WHERE f.user_id = ?
      `,
      [user_id]
    );

    connection.release();
    return res.json(entries);

  } catch (error) {
    console.error("Error in getFavorites:", error);
    return res.status(500).json({ error: "Failed to fetch favorites" });
  }
};
