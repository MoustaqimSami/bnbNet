import React, { useRef, useState, useEffect } from "react";
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./ReviewsSection.css";
import ReviewsModal from "./ReviewsModal";

const API_BASE = import.meta.env.VITE_API_BASE;

export default function ReviewsSection({ listingId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const sliderRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [showModal, setShowModal] = useState(false);

  // Fetch reviews from backend
  useEffect(() => {
    async function fetchReviews() {
      try {
        const res = await fetch(`${API_BASE}/api/reviews/by-listing?listingId=${listingId}`);
        const data = await res.json();
        
        if (!res.ok) {
          setError(data.error || "Error loading reviews");
        } else {
          setReviews(data); // ← REAL DATA HERE
        }
      } catch (err) {
        setError("Network error: " + err.message);
      }
      setLoading(false);
    }

    fetchReviews();
  }, [listingId]);

  if (loading) return <p>Loading reviews...</p>;
  if (error) return <p>{error}</p>;
  if (reviews.length === 0) return <p>No reviews yet.</p>;

  const handleArrowClick = (direction) => {
    const container = sliderRef.current;
    if (!container) return;

    const scrollAmount = container.offsetWidth * 0.408;
    const delta = direction === "left" ? -scrollAmount : scrollAmount;

    container.scrollTo({ left: container.scrollLeft + delta, behavior: "smooth" });
  };

  return (
    <>
      <section className="reviews-section">
        {/* Header */}
        <div className="reviews-header">
          <div className="reviews-header-left">
            <FaStar className="reviews-star-icon" />
            <span className="reviews-score">
              {(
                reviews.reduce((sum, r) => sum + Number(r.rating), 0) /
                reviews.length
              ).toFixed(1)}
            </span>
          </div>
          <div className="reviews-divider" />
          <h2 className="reviews-count">{reviews.length} reviews</h2>
        </div>

        <div className="reviews-slider-wrapper">
          <button className="reviews-scroll-btn left" onClick={() => handleArrowClick("left")}>
            <FaChevronLeft />
          </button>

          <div
            className="reviews-slider"
            ref={sliderRef}
          >
            {reviews.map((review) => (
              <article key={review.review_id} className="review-card">
                <div className="review-card-header">
                  <div className="review-user">
                    <img
                      src={review.avatar || "/default-avatar.png"}
                      alt="Avatar"
                      className="review-avatar"
                    />
                    <span className="review-name">
                      {review.first_name} {review.last_name}
                    </span>
                  </div>

                  <div className="review-rating">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar
                        key={i}
                        className={i < review.rating ? "review-star review-star-filled" : "review-star"}
                      />
                    ))}
                  </div>
                </div>

                <p className="review-comment">{review.reviewText}</p>
                <time className="review-date">
                  {new Date(review.reviewedOn).toLocaleDateString()}
                </time>
              </article>
            ))}
          </div>

          <button className="reviews-scroll-btn right" onClick={() => handleArrowClick("right")}>
            <FaChevronRight />
          </button>

          <div className="reviews-show-all-wrapper">
            <button onClick={() => setShowModal(true)} className="reviews-show-all-btn">
              Show All
            </button>
          </div>
        </div>
      </section>

      {showModal && (
        <ReviewsModal reviews={reviews} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}
