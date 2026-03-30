import React from "react";
import { FaStar } from "react-icons/fa";
import { LuCalendarDays } from "react-icons/lu";
import { HiUserGroup } from "react-icons/hi2";
import FallbackImage from "../../../assets/fallback.png";

import "./BookingCardUpcoming.css";

export default function BookingCardUpcoming({
  booking,
  onCardClick,
  onCancel,
}) {
  const {
    title,
    location,
    images,
    meta,
    amenities,
    avg_rating,
    total_reviews,
    dateRange,
    guestsCount,
  } = booking;

  const handleImgError = (e) => {
    e.target.src = FallbackImage;
  };

  const handleCancel = (e) => {
    e.stopPropagation();
    if (onCancel) onCancel(booking);
  };

  const safeAmenities = Array.isArray(amenities)
    ? amenities.join(" · ")
    : amenities;

  const ratingValue = avg_rating ? Number(avg_rating).toFixed(1) : "0.0";
  const reviewsLabel = `(${total_reviews || 0} reviews)`;
  const guestsLabel =
    typeof guestsCount === "number"
      ? `${guestsCount} guest${guestsCount === 1 ? "" : "s"}`
      : guestsCount;

  return (
    <article className="booking-card" onClick={onCardClick}>
      {/* LEFT: image */}
      <div className="booking-card-image-wrap">
        <img
          src={
            Array.isArray(images) && images.length > 0
              ? images[0]
              : FallbackImage
          }
          alt={title}
          className="booking-card-image"
          onError={handleImgError}
        />
      </div>

      {/* MIDDLE */}
      <div className="booking-card-main">
        <header className="booking-card-header">
          <div className="booking-card-title-group">
            <p className="booking-card-location">{location}</p>
            <h3 className="booking-card-title">{title}</h3>
          </div>
        </header>

        <div className="booking-card-divider" />

        <div className="booking-card-details">
          <p className="booking-card-meta">{meta}</p>
          <p className="booking-card-amenities">{safeAmenities}</p>
        </div>

        <div className="booking-card-divider" />

        <footer className="booking-card-footer">
          <div className="booking-card-rating">
            <span className="booking-rating-value">{ratingValue}</span>
            <FaStar className="booking-rating-star" />
            <span className="booking-rating-reviews">{reviewsLabel}</span>
          </div>
        </footer>
      </div>

      {/* RIGHT */}
      <aside className="booking-card-side" onClick={(e) => e.stopPropagation()}>
        <div className="booking-side-info">
          <div className="booking-side-row">
            <LuCalendarDays className="booking-side-icon" />
            <span className="booking-side-text">{dateRange}</span>
          </div>
          <div className="booking-side-row">
            <HiUserGroup className="booking-side-icon" />
            <span className="booking-side-text">{guestsLabel}</span>
          </div>
        </div>

        <div className="booking-side-actions">
          <button
            type="button"
            className="booking-btn booking-btn--cancel"
            onClick={handleCancel}
          >
            Cancel
          </button>
        </div>
      </aside>
    </article>
  );
}