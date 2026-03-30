import { connectDB } from "../lib/db.js";

export const getAllListings = async (req, res) => {
    try {
        const connection = await connectDB.getConnection();

        const [rows] = await connection.execute(
            `
      SELECT 
          l.*,

          u.user_id AS host_id,
          u.first_name AS host_first_name,
          u.last_name AS host_last_name,
          u.preferred_name AS host_preferred_name,
          u.username AS host_username,
          u.avatar AS host_avatar,

          -- Avg rating
          (SELECT AVG(r.rating) 
             FROM reviews r 
             WHERE r.listing_id = l.listing_id) AS avg_rating,
          
          -- Review count
          (SELECT COUNT(r.review_id) 
             FROM reviews r 
             WHERE r.listing_id = l.listing_id) AS total_reviews

      FROM listings l
      LEFT JOIN users u ON l.host_id = u.user_id;
      `
        );

        connection.release();
        return res.json(rows);

    } catch (err) {
        console.error("Error in getAllListings:", err);
        return res.status(500).json({ error: "Failed to load all listings" });
    }
};

export const getFeaturedCities = async (req, res) => {
    try {
        const connection = await connectDB.getConnection();

        const [rows] = await connection.execute(`
            SELECT 
            l.city,
            l.country,
            JSON_UNQUOTE(JSON_EXTRACT(l.images, '$[0]')) AS imageUrl
            FROM listings l
            JOIN (
                SELECT city, MIN(listing_id) AS listing_id
                FROM listings
                WHERE city IS NOT NULL AND city != ''
                GROUP BY city
            ) x ON l.listing_id = x.listing_id
            LIMIT 4;
                `);

        connection.release();
        return res.json(rows);
    } catch (err) {
        console.error("Error in getFeaturedCities:", err);
        return res.status(500).json({ error: "Failed to load featured cities" });
    }
};

export const getListingDetail = async (req, res) => {
    try {
        const { listingId } = req.query;
        if (!listingId) {
            return res.status(400).json({ error: "listingId query parameter is required" });
        }
        const connection = await connectDB.getConnection();

        const [rows] = await connection.execute(
            `
            SELECT 
                l.*,

                -- Host (Owner)
                u.user_id AS host_id,
                u.first_name AS host_first_name,
                u.last_name AS host_last_name,
                u.avatar AS host_avatar,

                -- Average rating
                (SELECT AVG(r.rating) FROM reviews r WHERE r.listing_id = l.listing_id) AS avg_rating,
                
                -- Total reviews
                (SELECT COUNT(r.review_id) FROM reviews r WHERE r.listing_id = l.listing_id) AS total_reviews

            FROM listings l
            LEFT JOIN users u ON l.host_id = u.user_id
            WHERE l.listing_id = ?;
            `,
            [listingId]
        );

        connection.release();
        if (rows.length === 0) {
            return res.status(404).json({ error: "Listing not found" });
        }
        return res.json(rows[0]);
    } catch (err) {
        console.error("Error in getListingDetail:", err);
        return res.status(500).json({ error: "Failed to load listing detail" });
    }
}

export const adminDeleteListing = async (req, res) => {
    const { listingId } = req.params;

    try {
        const connection = await connectDB.getConnection();

        const [result] = await connection.execute(
            `
      DELETE FROM listings
      WHERE listing_id = ?
      `,
            [listingId]
        );

        connection.release();

        if (result.affectedRows === 0) {
            return res
                .status(404)
                .json({ message: "Listing not found or already deleted" });
        }

        return res.json({ message: "Listing deleted successfully" });
    } catch (err) {
        console.error("Admin error deleting listing:", err);
        return res
            .status(500)
            .json({ message: "Failed to delete listing, please try again." });
    }
};