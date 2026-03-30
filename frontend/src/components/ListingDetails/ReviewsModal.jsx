// ReviewsModal.jsx
import React from "react";
import { FaStar, FaTimes } from "react-icons/fa";
import "./ReviewsModal.css";

export default function ReviewsModal({ reviews, onClose }) {
  return (
    <div className="reviews-modal">
      <div className="reviews-modal-backdrop" onClick={onClose} />

      <div className="reviews-modal-card">
        <div className="reviews-modal-header">
          <h2>All reviews</h2>
          <button
            type="button"
            className="reviews-modal-close"
            onClick={onClose}
          >
            <FaTimes />
          </button>
        </div>

        <div className="reviews-modal-content">
          <div className="reviews-modal-grid">
            {reviews.map((review, index) => (
              <article key={index} className="reviews-modal-item">
                <div className="reviews-modal-item-header">
                  <div className="reviews-modal-user">
                    <img
                      src={review.avatar}
                      alt={`${review.name} avatar`}
                      className="reviews-modal-avatar"
                    />
                    <div>
                      <div className="reviews-modal-name">{review.name}</div>
                      <time className="reviews-modal-date">
                        {review.date}
                      </time>
                    </div>
                  </div>

                  <div className="reviews-modal-rating">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar
                        key={i}
                        className={
                          i < review.rating
                            ? "reviews-modal-star filled"
                            : "reviews-modal-star"
                        }
                      />
                    ))}
                  </div>
                </div>

                <p className="reviews-modal-comment">{review.reviewText}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
