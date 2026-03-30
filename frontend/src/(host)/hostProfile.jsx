import { useEffect } from "react";
import { useState } from "react";

import Card from "../components/HostPages/Cards/Card.jsx";
import ListingCard from "../components/GuestPages/ListingCard/ListingCard.jsx";

import { FaStar } from "react-icons/fa";

import "./hostProfile.css";
import { useNavigate, useParams } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE;
const HostProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dummyReview = (review) => {
    return (
      <article className="review-card">
        <div className="review-card-header">
          <div className="review-user">
            <img
              src={review.avatar}
              alt={`${review.name} avatar`}
              className="review-avatar"
            />
            <span className="review-name">{review.name}</span>
          </div>

          <div className="review-rating">
            {Array.from({ length: 5 }).map((_, i) => (
              <FaStar
                key={i}
                className={
                  i < review.rating
                    ? "review-star review-star-filled"
                    : "review-star"
                }
              />
            ))}
          </div>
        </div>

        <p className="review-comment">{review.comment}</p>
        <time className="review-date">{review.date}</time>
      </article>
    );
  };

  const dummyListing = {
    id: 1,
    imageUrl: "https://picsum.photos/400/300", // random placeholder
    title: "Cozy Mountain Cabin",
    location: "Banff, Alberta",
    meta: "Entire cabin · 2 beds · 1 bath",
    amenities: "Wi-Fi • Fireplace • Free Parking",
    rating: 4.8,
    reviews: 124,
    price: 189,
  };
  const [profile, setProfile] = useState(null);
  const [reviews, setReviews] = useState([]); // <-- add this
  const [propertiesList, setPropertiesList] = useState(null);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);

  const toggleShowAllReviews = () => {
    setShowAllReviews(!showAllReviews);
  };

  useEffect(() => {
    async function loadProperties() {
      try {
        const res = await fetch(`${API_BASE}/api/properties/${id}`, {
          method: "GET",
          credentials: "include",
        });

        const data = await res.json();

        if (!res.ok) {
          console.error("Could not load properties");
          return;
        }
        setPropertiesList(data);
        // setPropertiesList(data);
      } catch (err) {
        console.error("Error loading properties:", err);
      }
    }

    async function fetchProfile() {
      try {
        const res = await fetch(`${API_BASE}/api/users/profile/${id}`, {
          credentials: "include",
        });
        if (!res.ok) throw new Error("Failed to fetch profile");
        const data = await res.json();
        setProfile(data);
      } catch (err) {
        console.error(err);
        console.error("Error loading profile");
      }
    }

    async function fetchReviews() {
      try {
        const res = await fetch(`${API_BASE}/api/reviews/by-host/${id}`, {
          credentials: "include",
        });
        if (!res.ok) throw new Error("Failed to fetch reviews");
        const dataReviews = await res.json();
        setReviews(dataReviews);
      } catch (err) {
        console.error(err);
        console.error("Error loading reviews");
      }
    }

    fetchProfile();
    fetchReviews();
    loadProperties();
  }, [id]);

  // Load bootstrap use effect
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
    link.id = "bootstrap-host";
    document.head.appendChild(link);

    return () => {
      const existing = document.getElementById("bootstrap-host");
      if (existing) existing.remove();
    };
  }, []);
  return (
    <>
      {/* Report modal  */}
      {showReportModal && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Report User</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => {
                    setShowReportModal(false);
                  }}
                ></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to report this user?</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setShowReportModal(false);
                  }}
                >
                  Cancel
                </button>
                <button type="button" className="btn btn-danger">
                  Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="host-container">
        <div className="row justify-content-center">
          <div className="col-auto">
            <img
              className="profile-image"
              src={
                profile?.avatar ||
                "https://media.istockphoto.com/id/1495088043/vector/user-profile-icon-avatar-or-person-icon-profile-picture-portrait-symbol-default-portrait.jpg?s=612x612&w=0&k=20&c=dhV2p1JwmloBTOaGAtaA3AW1KSnjsdMt7-U_3EZElZ0="
              }
            />
          </div>
          <div className="col-auto align-self-center text-center">
            <h1>
              {profile?.first_name} {profile?.last_name}
            </h1>
            {/* <br /> */}
            <h4>{profile?.username}</h4>
          </div>
        </div>

        <div className="row justify-content-end">
          <div className="col-auto">
            {/* <button
              type="button"
              className="btn btn-danger"
              onClick={() => {
                setShowReportModal(true);
              }}
            >
              Report user
            </button> */}
          </div>
        </div>

        <div className="row justify-content-start">
          <div className="col-auto">
            <h2>Reviews</h2>
          </div>
        </div>

        <div
          className={
            !showAllReviews
              ? "row justify-content-center gap-3"
              : "row justify-content-center gap-3"
          }
        >
          {reviews.length === 0 ? (
            <p className="text-center">No reviews yet.</p>
          ) : (
            (showAllReviews ? reviews : reviews.slice(0, 3)).map((review) => (
              <div
                className={!showAllReviews ? "col-3" : "col-12"}
                key={review.review_id}
              >
                {dummyReview({
                  name: `${review.first_name} ${review.last_name}`,
                  avatar:
                    review.avatar ||
                    "https://media.istockphoto.com/id/1495088043/vector/user-profile-icon-avatar-or-person-icon-profile-picture-portrait-symbol-default-portrait.jpg?s=612x612&w=0&k=20&c=dhV2p1JwmloBTOaGAtaA3AW1KSnjsdMt7-U_3EZElZ0=",
                  rating: Number(review.rating) || 0,
                  comment: review.reviewText,
                  date: new Date(review.reviewedOn).toLocaleDateString(),
                })}
              </div>
            ))
          )}
        </div>
        <div className="row justify-content-center">
          <div className="col-auto">
            <button
              type="button"
              className="btn btn-light"
              onClick={() => {
                toggleShowAllReviews();
              }}
              style={{ width: "110px", marginTop: "10px" }}
            >
              {showAllReviews ? "Show Less" : "Show All"}
            </button>
          </div>
        </div>

        <div className="row justify-content-start">
          <div className="col-auto">
            <h2>Properties</h2>
          </div>
        </div>

        <div className="d-flex flex-column gap-4">
          {propertiesList?.map((listing) => (
            <Card
              key={listing.listing_id}
              property={listing}
              onClick={() => navigate(`/listings/${listing.listing_id}`)}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default HostProfile;
