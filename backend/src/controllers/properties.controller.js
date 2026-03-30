import { json } from "express";
import { connectDB } from "../lib/db.js";

export const getProperties = async (req, res) => {
  try {
    const host_id = req.params.id;
    const connection = await connectDB.getConnection();

    const [rows] = await connection.execute(
      `
  SELECT
      l.listing_id,
      l.host_id,
      l.title,
      l.city,
      l.country,
      l.propertyType,
      l.beds,
      l.baths,
      l.price_per_night,
      l.amenities,
      l.images,
      COALESCE(bp.total_bookings, 0) AS total_bookings,
      COALESCE(bp.total_earnings, 0) AS total_earnings,
      COALESCE(rv.review_count, 0)   AS review_count,
      COALESCE(rv.avg_rating, 0)     AS avg_rating
  FROM listings AS l

  LEFT JOIN (
      SELECT
          b.listing_id,
          COUNT(*) AS total_bookings,
          SUM(p.basePrice - p.discounts + p.taxes + p.otherFees) AS total_earnings
      FROM bookings AS b
      LEFT JOIN payment AS p
          ON p.bookingID = b.booking_id
      GROUP BY b.listing_id
  ) AS bp
      ON bp.listing_id = l.listing_id

  LEFT JOIN (
      SELECT
          listing_id,
          COUNT(*)    AS review_count,
          AVG(rating) AS avg_rating
      FROM reviews
      GROUP BY listing_id
  ) AS rv
      ON rv.listing_id = l.listing_id

  WHERE l.host_id = ?;
  `,
      [host_id]
    );

    connection.release();

    return res.json(rows);
  } catch (err) {
    console.error("Error in property fetching:", err);
    return res.status(500).json({ error: "Failed to fetch properties" });
  }
};


export const getMonthlyEarnings = async (req, res) => {
  try {
    const host_id = req.params.id;
    const connection = await connectDB.getConnection();

    const [rows] = await connection.execute(
      `
      SELECT
          YEAR(b.check_in_date)  AS year,
          MONTH(b.check_in_date) AS month,
          SUM(p.basePrice - p.discounts + p.taxes + p.otherFees) AS total_earnings
      FROM bookings AS b
      JOIN listings AS l
          ON l.listing_id = b.listing_id
      JOIN payment AS p
          ON p.bookingID = b.booking_id
      WHERE l.host_id = ?
      GROUP BY
          YEAR(b.check_in_date),
          MONTH(b.check_in_date)
      ORDER BY
          YEAR(b.check_in_date),
          MONTH(b.check_in_date);
      `,
      [host_id]
    );

    connection.release();
    return res.json(rows);
  } catch (err) {
    console.error("Error in monthly earnings query:", err);
    return res.status(500).json({ error: "Failed to fetch monthly earnings" });
  }
};