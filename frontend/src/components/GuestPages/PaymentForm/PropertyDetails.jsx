// src/components/GuestPages/PaymentForm/PropertyDetails.jsx
import React from "react";
import { LuCalendarDays } from "react-icons/lu";
import { HiUserGroup } from "react-icons/hi2";
import { FaStar } from "react-icons/fa";

const PROPERTY_TYPE_LABEL = {
  Entire: "Entire home",
  "Entire home": "Entire home",
  Private: "Private room",
  Shared: "Shared room",
};

const formatDate = (date) =>
  date.toLocaleDateString("en-CA", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const PropertyDetails = ({ listing, checkIn, checkOut, guests }) => {
  if (!listing) return null;

  const {
    title,
    city,
    country,
    propertyType,
    beds,
    baths,
    guest_capacity,
    images,
    imageUrl,
    avg_rating,
    total_reviews,
  } = listing;

  const guestCount = guests || guest_capacity || 1;

  const typeLabel =
    PROPERTY_TYPE_LABEL[propertyType] ?? (propertyType || "Entire place");

  const bedsLabel =
    typeof beds === "number"
      ? `${beds} bed${beds > 1 ? "s" : ""}`
      : "Beds not specified";

  const bathsLabel =
    typeof baths === "number"
      ? `${baths} bath${baths > 1 ? "s" : ""}`
      : "Baths not specified";

  const meta = `${
    guest_capacity ?? guestCount
  } guests · ${typeLabel} · ${bedsLabel} · ${bathsLabel}`;

  const coverImage =
    Array.isArray(images) && images.length > 0
      ? images[0]
      : imageUrl ||
        "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=900&q=80";

  const ratingValue =
    typeof avg_rating === "number" ? avg_rating.toFixed(1) : null;
  const reviewsLabel =
    typeof total_reviews === "number" ? `${total_reviews} reviews` : null;

  const locationLine = city
    ? `${typeLabel} in ${city}${country ? `, ${country}` : ""}`
    : typeLabel;

  return (
    <div className="property-summary">
      {/* IMAGE */}
      <div className="property-summary__image-wrapper">
        <img src={coverImage} alt={title} className="property-summary__image" />
      </div>

      {/* CONTENT */}
      <div className="property-summary__content">
        <p className="property-summary__type">{locationLine}</p>
        <h3 className="property-summary__name">{title}</h3>

        {ratingValue && (
          <div className="property-summary__meta-row property-summary__rating-row">
            <FaStar className="property-summary__meta-icon property-summary__rating-icon" />
            <span className="property-summary__rating-text">
              {ratingValue}
              {reviewsLabel ? (
                <span className="property-summary__rating-reviews">
                  {" "}
                  · {reviewsLabel}
                </span>
              ) : null}
            </span>
          </div>
        )}

        <div className="property-summary__divider" />

        <p className="property-summary__details">{meta}</p>

        <div className="property-summary__meta">
          <div className="property-summary__meta-row">
            <LuCalendarDays className="property-summary__meta-icon" />
            <span>
              {formatDate(checkIn)} – {formatDate(checkOut)}
            </span>
          </div>

          <div className="property-summary__meta-row">
            <HiUserGroup className="property-summary__meta-icon" />
            <span>
              {guestCount} guest{guestCount === 1 ? "" : "s"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
