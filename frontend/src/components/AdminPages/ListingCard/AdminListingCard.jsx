import { FaStar } from "react-icons/fa";
import FallbackImage from "../../../assets/fallback.png";

import "../../GuestPages/ListingCard/ListingCard.css";
import "./AdminListingCard.css";

export default function AdminListingCard({
  listing,
  onClick,
  onDelete,
  onMessageHost,
}) {
  const handleImgError = (e) => {
    e.target.src = FallbackImage;
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    if (onDelete) {
      onDelete(listing);
    }
  };

  const handleMessageClick = (e) => {
    e.stopPropagation();
    if (onMessageHost) {
      onMessageHost(listing);
    }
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
            <p className="listing-card-location">{listing.location}</p>
            <h3 className="listing-card-title">{listing.title}</h3>
          </div>

          <div className="admin-card-actions admin-booking-actions">
            <button
              type="button"
              className="admin-booking-pill admin-booking-pill--host"
              onClick={handleMessageClick}
            >
              Message host
            </button>

            <button
              type="button"
              className="admin-booking-pill admin-booking-pill--cancel"
              onClick={handleDeleteClick}
            >
              Delete listing
            </button>
          </div>
        </div>

        <div className="listing-divider" />

        <div className="listing-card-details">
          <p className="listing-card-meta">{listing.meta}</p>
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
            <span className="price-amount">${listing.price_per_night}</span>
            <span className="price-unit">/night</span>
          </div>
        </div>
      </div>
    </div>
  );
}
