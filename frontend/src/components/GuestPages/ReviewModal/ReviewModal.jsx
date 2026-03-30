import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import "../../ListingDetails/ReportModal.css";
import "./ReviewModal.css";

export default function ReviewModal({ booking, onClose }) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const review = {
      bookingId: booking?.booking_id,
      listingId:
        booking?.listingId ||
        booking?.listing?.listing_id ||
        booking?.listing_id,
      rating,
      comment,
    };

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE}/api/reviews`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(review),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Failed to submit review");
        return;
      }

      // success? no alert, simply close
      onClose();
    } catch (err) {
      console.error("Error submitting review:", err);
      alert("Something went wrong.");
    }
  };

  const displayRating = hoverRating || rating;

  return (
    <div className="report-modal">
      <div className="report-modal-backdrop" onClick={onClose} />

      <div className="report-modal-card">
        {/* HEADER */}
        <div className="report-modal-header">
          <h2>Add a review</h2>
          <button className="report-close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* RATING (in stars) */}
          <div className="report-field">
            <label className="report-label">Your rating</label>
            <div className="review-stars-row">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={`review-star-btn ${
                    displayRating >= star ? "review-star-btn--active" : ""
                  }`}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  aria-label={`${star} star${star > 1 ? "s" : ""}`}
                >
                  <FaStar className="review-star-icon" />
                </button>
              ))}
            </div>
          </div>

          <div className="report-field">
            <label className="report-label">Tell us about your stay</label>
            <div className="report-textarea-wrapper">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Clean unit, cozy setup, great location... What stood out for you?"
                className="report-textarea"
                rows={6}
                required
              />
            </div>
          </div>

          {/* FOOTER */}
          <div className="report-footer">
            <button
              type="button"
              className="report-btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="report-btn-primary">
              Submit review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
