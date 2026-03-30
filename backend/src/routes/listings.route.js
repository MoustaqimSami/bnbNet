import express from "express";
import { getFeaturedCities,getListingDetail,getAllListings, adminDeleteListing } from "../controllers/listings.controller.js";

const router = express.Router();

// GET /api/listings/featured-cities
router.get("/",getAllListings);
router.get("/featured-cities", getFeaturedCities);
router.get("/listing-detail",getListingDetail);

// Admin delete listing
router.delete("/admin/:listingId", adminDeleteListing);

export default router;