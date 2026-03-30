import React, { useEffect, useState } from "react";
import { FaStar, FaRegHeart, FaHeart } from "react-icons/fa";

import AboutSection from "./AboutSection";
import PricingCard from "./PricingCard";
import ReportButton from "./ReportButton";
import ReportModal from "./ReportModal";
import ImageGallery from "./ImageGallery";
import ReviewsSection from "./ReviewsSection";
import HostSection from "./HostSection";
import ListingMap from "./Map/ListingMap";
import { useNavigate } from "react-router-dom";

import useFavorites from "../../hooks/useFavorites.js";

import "./ListingDetails.css";

export default function ListingDetails({
  id,
  initialCheckin,
  initialCheckout,
  initialGuests,
}) {
  const API_BASE = import.meta.env.VITE_API_BASE;

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showReport, setShowReport] = useState(false);

  const navigate = useNavigate();

  const {
    isFavourite: checkFav,
    addFavorite,
    removeFavorite,
    loading: favLoading,
  } = useFavorites(API_BASE);

  const isFavourite = !favLoading && checkFav(Number(id));

  const handleFavouriteClick = () => {
    if (isFavourite) {
      removeFavorite(Number(id));
    } else {
      addFavorite(Number(id));
    }
  };

  const handleBook = (bookingFields) => {
    navigate(`/payment/${id}`, {
      state: { booking: { ...listing, ...bookingFields } },
    });
  };

  // Fetch listing from backend
  useEffect(() => {
    async function loadListing() {
      try {
        const res = await fetch(
          `${API_BASE}/api/listings/listing-detail?listingId=${id}`
        );

        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          setError(data.error || "Failed to load listing");
        } else {
          // Ensure arrays
          data.images = Array.isArray(data.images) ? data.images : [];
          data.amenities = Array.isArray(data.amenities) ? data.amenities : [];

          setListing(data);
        }
      } catch (err) {
        setError("Network error: " + err.message);
      }

      setLoading(false);
    }

    loadListing();
  }, [id, API_BASE]);

  // Loading states
  if (loading) return <div className="listing-loading">Loading...</div>;
  if (error) return <div className="listing-error">{error}</div>;
  if (!listing)
    return <div className="listing-not-found">Listing not found.</div>;

  return (
    <>
      {/* HEADER */}
      <header className="listing-details-header">
        <div className="listing-title-block">
          <h1 className="listing-title">{listing.title}</h1>

          <div className="listing-subrow">
            <span className="listing-location">
              {listing.city}
              {listing.country ? `, ${listing.country}` : ""}
            </span>

            <span className="listing-rating-dot">•</span>

            <FaStar className="listing-rating-star" />
            <span className="listing-rating-value">
              {Number(listing.avg_rating).toFixed(1)}
            </span>

            <button className="listing-reviews-button">
              {listing.total_reviews} reviews
            </button>
          </div>
        </div>

        {/* FAVOURITE BUTTON */}
        <button
          type="button"
          className="listing-favourite-button"
          onClick={handleFavouriteClick}
          disabled={favLoading}
          aria-label={
            isFavourite ? "Remove from favourites" : "Add to favourites"
          }
          title={isFavourite ? "Remove from favourites" : "Add to favourites"}
        >
          {isFavourite ? (
            <FaHeart className="listing-favourite-icon filled" />
          ) : (
            <FaRegHeart className="listing-favourite-icon" />
          )}
        </button>
      </header>

      {/* ABOUT + PRICING */}
      <section className="listing-main-row">
        <AboutSection listing={listing} />

        <PricingCard
          pricePerNight={listing.price_per_night}
          maxGuests={listing.guest_capacity}
          unavailableDates={listing.unavailableDates ?? []}
          checkInSelected={initialCheckin || null}
          checkOutSelected={initialCheckout || null}
          guestCountSelected={initialGuests ?? 1}
          discount={90}
          onBook={handleBook}
        />
      </section>

      {/* IMAGES */}
      <ImageGallery images={listing.images} />

      {/* REPORT BUTTON */}
      <ReportButton onClick={() => setShowReport(true)} />
      {showReport && (
        <ReportModal
          onClose={() => setShowReport(false)}
          reportedId={listing.host_id} // reported listing host's id
          type="HOST" // to specify report type
        />
      )}

      {/* REVIEWS + HOST */}
      <ReviewsSection listingId={id} />
      <HostSection hostId={listing.host_id} />

      {/* MAP */}
      <ListingMap
        lat={Number(listing.latitude)}
        lng={Number(listing.longitude)}
        title={listing.title}
      />
    </>
  );
}
