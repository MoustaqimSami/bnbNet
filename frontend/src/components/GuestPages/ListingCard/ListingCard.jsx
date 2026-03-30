import React from "react";
import { FaStar, FaRegHeart, FaHeart } from "react-icons/fa";
import FallbackImage from "../../../assets/fallback.png";
import useFavorites from "../../../hooks/useFavorites.js";
import "./ListingCard.css";

export default function ListingCard({ listing, onClick, onUnfavourite }) {
  const API_BASE = import.meta.env.VITE_API_BASE;

  const {
    isFavourite,
    addFavorite,
    removeFavorite,
  } = useFavorites(API_BASE);

  const liked = isFavourite(listing.listing_id);

  const handleHeartClick = async (e) => {
    e.stopPropagation(); // prevent opening listing

    if (liked) {
      await removeFavorite(listing.listing_id);

      // Remove from favourites if not favourited
      if (onUnfavourite) onUnfavourite(listing.listing_id);
    } else {
      await addFavorite(listing.listing_id);
    }
  };

  const handleImgError = (e) => {
    e.target.src = FallbackImage;
  };

  return (
    <div className="listing-card" onClick={onClick}>
      <div className="listing-card-image-wrap">
        <img
          src={
            Array.isArray(listing.images) && listing.images.length > 0
              ? listing.images[0]
              : FallbackImage
          }
          alt={listing.title}
          className="listing-card-image"
          onError={handleImgError}
        />
      </div>

      <div className="listing-card-content">
        <div className="listing-card-header">
          <div className="listing-card-title-group">
            <p className="listing-card-location">{listing.city}, {listing.country} </p>
            <h3 className="listing-card-title">{listing.title}</h3>
          </div>

          <button
            className="listing-card-heart"
            type="button"
            onClick={handleHeartClick}
          >
            {liked ? (
              <FaHeart className="heart-icon heart-filled" />
            ) : (
              <FaRegHeart className="heart-icon" />
            )}
          </button>
        </div>

        <div className="listing-divider" />

        <div className="listing-card-details">
          <p className="listing-card-meta">{listing.propertyType} · {listing.beds} beds · {listing.baths} baths </p>
          <p className="listing-card-amenities">
            {Array.isArray(listing.amenities)
              ? listing.amenities.join(" · ")
              : listing.amenities}
          </p>
        </div>

        <div className="listing-divider" />

        <div className="listing-card-footer">
          <div className="listing-card-rating">
            <span className="rating-value">
              {listing.avg_rating
                ? Number(listing.avg_rating).toFixed(1)
                : "0.0"}
            </span>
            <FaStar className="rating-star" />
            <span className="rating-reviews">
              ({listing.total_reviews || 0} reviews)
            </span>
          </div>

          <div className="listing-card-price">
            <span className="price-amount">
              ${listing.price_per_night}
            </span>
            <span className="price-unit">/night</span>
          </div>
        </div>
      </div>
    </div>
  );
}
