import { json } from "express";
import { connectDB } from "../lib/db.js";

export const addListing = async (req, res) => {
  try {
    const { listing } = req.body;

    if (!listing) {
      return res.status(400).json({ error: "Missing listing" });
    }

    const connection = await connectDB.getConnection();

    const data = {
      host_id: listing.host_id,
      title: listing.title ?? "",
      description: listing.description ?? "",
      house_number: listing.houseNumber ?? "",
      apartment_suite: listing.apartment ?? "",
      city: listing.city ?? "",
      state_province: listing.state ?? "",
      country: listing.country ?? "",
      postal_code: listing.zip ?? "",

      beds: listing.bedrooms ?? 0,
      baths: listing.bathrooms ?? 0,
      bedrooms: listing.bedrooms ?? 0,
      price_per_night: listing.price ?? 0,
      guest_capacity: listing.guests ?? 0,

      propertyType: listing.property_type ?? "Entire",

      amenities: JSON.stringify(listing.amenities ?? []),
      images: JSON.stringify(listing.pict ?? []),

      latitude: listing.latitude ?? 0,
      longitude: listing.longitude ?? 0,

      created_at: new Date(),
      updated_at: new Date(),
    };

    const parts = [
      data.house_number,
      data.apartment_suite,
      data.city,
      data.state_province,
      data.postal_code,
      data.country,
    ];

    const addressString = parts.filter(Boolean).join(", ");
    try {
      // TODO: DO NOT HAVE THE API KEY HERE
      const apiKey = "AIzaSyC8dHOd5nsn0HE7RkiECfzKn2D7_ZZoMbk";
      const url =
        "https://maps.googleapis.com/maps/api/geocode/json?" +
        new URLSearchParams({
          address: addressString,
          key: apiKey,
        });

      const res = await fetch(url);
      const toJson = await res.json();

      if (!toJson.results || toJson.results.length === 0) {
        console.error("No geocoding results found for:", addressString);
      } else {
        data.latitude = toJson.results[0].geometry.location.lat;
        data.longitude = toJson.results[0].geometry.location.lng;
      }
    } catch (e) {
      console.error("Couldn't calculate coordinates", e);
    }

    await connection.query("INSERT INTO listings SET ?", data);

    connection.release();

    return res.status(201).json({ message: "Listing added" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const editListing = async (req, res) => {
  try {
    const { listing } = req.body;

    if (!listing) {
      return res.status(400).json({ error: "Missing listing" });
    }

    const connection = await connectDB.getConnection();

    const data = {
      host_id: listing.host_id,
      title: listing.title ?? "",
      description: listing.description ?? "",
      house_number: listing.houseNumber ?? "",
      apartment_suite: listing.apartment ?? "",
      city: listing.city ?? "",
      state_province: listing.state ?? "",
      country: listing.country ?? "",
      postal_code: listing.zip ?? "",

      beds: listing.bedrooms ?? 0,
      baths: listing.bathrooms ?? 0,
      bedrooms: listing.bedrooms ?? 0,
      price_per_night: listing.price ?? 0,
      guest_capacity: listing.guests ?? 0,

      propertyType: listing.property_type ?? "Entire",

      amenities: JSON.stringify(listing.amenities ?? []),
      images: JSON.stringify(listing.pict ?? []),

      latitude: listing.latitude ?? 0,
      longitude: listing.longitude ?? 0,

      updated_at: new Date(),
    };

    const parts = [
      data.house_number,
      data.apartment_suite,
      data.city,
      data.state_province,
      data.postal_code,
      data.country,
    ];

    const addressString = parts.filter(Boolean).join(", ");
    try {
      // TODO: DO NOT HAVE THE API KEY HERE
      const apiKey = "AIzaSyC8dHOd5nsn0HE7RkiECfzKn2D7_ZZoMbk";
      const url =
        "https://maps.googleapis.com/maps/api/geocode/json?" +
        new URLSearchParams({
          address: addressString,
          key: apiKey,
        });

      const res = await fetch(url);
      const toJson = await res.json();

      if (!toJson.results || toJson.results.length === 0) {
        console.error("No geocoding results found for:", addressString);
      } else {
        data.latitude = toJson.results[0].geometry.location.lat;
        data.longitude = toJson.results[0].geometry.location.lng;
      }
    } catch (e) {
      console.error("Couldn't calculate coordinates", e);
    }

    // IMPORTANT: UPDATE instead of INSERT
    const listingId = listing.listing_id;

    const [result] = await connection.query(
      "UPDATE listings SET ? WHERE listing_id = ?",
      [data, listingId]
    );

    connection.release();

    return res.status(201).json({ message: "Listing added" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const removeListing = async (req, res) => {
  const listing_id = req.params.id;
  const host_id = req.user.user_id;  

  try {
    const connection = await connectDB.getConnection();

    const [result] = await connection.execute(
      `DELETE FROM listings 
       WHERE listing_id = ? AND host_id = ?`,
      [listing_id, host_id]
    );

    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Listing not found or unauthorized" });
    }

    return res.json({ success: true, message: "Listing deleted" });
  } catch (err) {
    console.error("Error deleting listing:", err);
    return res.status(500).json({ error: "Failed to delete listing" });
  }
};
