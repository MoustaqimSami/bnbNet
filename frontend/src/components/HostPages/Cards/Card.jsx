import React from "react";
import { useState } from "react";
import { FaStar, FaRegHeart, FaHeart } from "react-icons/fa";

import "./HostListingCard.css";

// rough const card now
const Card = ({ property, children, onClick }) => {
  return (
    <>
      <div className="listing-card" onClick={onClick}>
        <div className="listing-card-image-wrap">
          <img
            src={
              property?.images?.[0] ||
              "https://img.freepik.com/free-vector/charming-house-with-tree-illustration_1308-176337.jpg"
            }
            alt="red"
            className="listing-card-image"
            onError={() => {}}
          />
        </div>

        <div className="listing-card-content">
          <div className="listing-card-header">
            <div className="listing-card-title-group">
              <p className="listing-card-location-cam">{property.city}</p>
              <h3 className="listing-card-title">{property.title}</h3>
            </div>

            <button
              className="listing-card-heart"
              type="button"
              onClick={() => {}}
            >
              {/* <FaHeart className="heart-icon heart-filled" /> */}
              <div>{children}</div>
            </button>
          </div>

          <div className="listing-divider" />

          <div className="listing-card-details">
            <p className="listing-card-meta">
              {property.propertyType} · {property.beds} beds · {property.baths}{" "}
              baths
            </p>
            <p className="listing-card-amenities">
              {property.amenities.join(", ")}
            </p>
          </div>

          <div className="listing-divider" />

          <div className="listing-card-footer">
            <div className="listing-card-rating">
              <span className="rating-value">
                {Number(property.avg_rating).toFixed(2)}
              </span>
              <FaStar className="rating-star" />
              <span className="rating-reviews">
                {property.review_count} reviews
              </span>
            </div>

            <div className="listing-card-price">
              <span className="price-amount">${property.price_per_night}</span>
              <span className="price-unit">/night</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Card;
