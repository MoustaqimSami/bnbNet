import "./PopularPicks.css";

import { useState, useEffect } from "react";
import useListings from "../../../hooks/useListings.js";

const API_BASE = import.meta.env.VITE_API_BASE;

const getPopularListings = (listings) => {
  if (!Array.isArray(listings) || listings.length === 0) {
    return { featured: null, others: [] };
  }

  const sorted = [...listings].sort((a, b) => {
    if (b.avg_rating !== a.avg_rating) return b.avg_rating - a.avg_rating;
    if (b.total_reviews !== a.total_reviews) return b.total_reviews - a.total_reviews;
    return a.price_per_night - b.price_per_night;
  });

  const [featured, ...rest] = sorted;
  return {
    featured,
    others: rest.slice(0, 4),
  };
};

// ---- Helper: Choose image ----
const getImage = (listing) => {
  if (!listing) return "";
  if (Array.isArray(listing.images) && listing.images.length > 0) {
    return listing.images[0];
  }
  return "";
};

// ---- Helper: Format price ----
const formatPrice = (listing) => {
  const raw = listing.price_per_night ?? 0;
  return `$${raw}`;
};

export default function PopularPicks({ onPropertyClick }) {

  // Fetch listings from backend
  const { alllistings, loading, error } = useListings(API_BASE);
  const { featured, others } = getPopularListings(alllistings);

  const handleClick = (listing) => {
    if (onPropertyClick) onPropertyClick(listing);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section className="popular-section">
      <div className="popular-header">
        <h2 className="popular-title">Popular Picks</h2>
        <p className="popular-subtitle">Where people enjoyed the most</p>
      </div>

      <div className="popular-grid">
        {/* Featured card */}
        {featured && (
          <button
            type="button"
            className="popular-featured-card"
            onClick={() => handleClick(featured)}
          >
            <div className="popular-image-wrap popular-image-wrap--tall">
              <img
                src={getImage(featured)}
                alt={`${featured.title}, ${featured.city}, ${featured.country}`}
                className="popular-image"
              />

              <div className="popular-overlay" />
              <div className="popular-price-ribbon">
                <span className="popular-price-value">
                  {formatPrice(featured)}
                </span>
                <span className="popular-price-text">per night</span>
              </div>

              <div className="popular-text-block popular-text-block--featured">
                <p className="popular-property-title">{featured.title}</p>
                <p className="popular-property-location">
                  {featured.city}, {featured.country}
                </p>
              </div>
            </div>
          </button>
        )}

        {/* 4 side cards */}
        <div className="popular-side-grid">
          {others.map((listing) => (
            <button
              key={listing.listing_id}
              type="button"
              className="popular-card"
              onClick={() => handleClick(listing)}
            >
              <div className="popular-image-wrap">
                <img
                  src={getImage(listing)}
                  alt={`${listing.title}, ${listing.city}, ${listing.country}`}
                  className="popular-image"
                />
                <div className="popular-overlay" />

                <div className="popular-price-ribbon">
                  <span className="popular-price-value">
                    {formatPrice(listing)}
                  </span>
                  <span className="popular-price-text">per night</span>
                </div>

                <div className="popular-text-block">
                  <p className="popular-property-title">{listing.title}</p>
                  <p className="popular-property-location">
                    {listing.city}, {listing.country}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
