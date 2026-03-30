import { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { HiOutlineCheckCircle } from "react-icons/hi";

import BookingCardUpcoming from "../../components/GuestPages/BookingCardUpcoming/BookingCardUpcoming";
import BookingCardPast from "../../components/GuestPages/BookingCardPast/BookingCardPast";
import ReviewModal from "../../components/GuestPages/ReviewModal/ReviewModal";
import FullPageSpinner from "../../components/FullPageSpinner";

import "../Home/home.css";
import "./MyBookings.css";

const PROPERTY_TYPE_LABEL = {
  Entire: "Entire home",
  Private: "Private room",
  Shared: "Shared room",
};

const PAGE_SIZE = 10;

const buildMeta = (listing) => {
  const { guest_capacity, beds, baths, propertyType } = listing;
  const guestsSegment = `${guest_capacity ?? "-"} guests`;
  const bedsSegment =
    beds != null ? `${beds} bed${beds > 1 ? "s" : ""}` : "– beds";
  const bathsSegment =
    baths != null ? `${baths} bath${baths > 1 ? "s" : ""}` : "– baths";
  const typeLabel = PROPERTY_TYPE_LABEL[propertyType] ?? "Entire place";
  return `${guestsSegment} · ${typeLabel} · ${bedsSegment} · ${bathsSegment}`;
};

const buildAmenitiesText = (listing, maxToShow = 4) => {
  if (!Array.isArray(listing.amenities)) return "";
  return listing.amenities.slice(0, maxToShow).join(" · ");
};

const formatDate = (value) => {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-CA", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const buildDateRange = (booking) => {
  const start = formatDate(booking.checkIn || booking.check_in_date);
  const end = formatDate(booking.checkOut || booking.check_out_date);
  if (!start || !end) return "";
  return `${start} – ${end}`;
};

export default function MyBookings() {
  const [cancelBooking, setCancelBooking] = useState(null);
  const [cancelSubmitting, setCancelSubmitting] = useState(false);
  const [cancelError, setCancelError] = useState("");
  const [reviewBooking, setReviewBooking] = useState(null);
  const [refundToastVisible, setRefundToastVisible] = useState(false);

  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("upcoming");
  const [page, setPage] = useState(1);

  const API_BASE = import.meta.env.VITE_API_BASE;

  useEffect(() => {
    async function fetchBookings() {
      try {
        const res = await fetch(`${API_BASE}/api/bookings`, {
          credentials: "include",
        });
        if (!res.ok) throw new Error("Failed to fetch bookings");
        const data = await res.json();

        const mapped = data.map((b) => ({
          booking_id: b.booking_id,
          status: b.booking_status?.toLowerCase() || "upcoming",
          guests: b.guestsNo,
          checkIn: b.check_in_date,
          checkOut: b.check_out_date,
          listing: {
            listing_id: b.listing_id,
            title: b.title,
            city: b.city,
            propertyType: b.propertyType,
            guest_capacity: b.guest_capacity,
            beds: b.beds,
            baths: b.baths,
            amenities: b.amenities,
            images: b.images || [],
            avg_rating: b.avg_rating,
            total_reviews: b.total_reviews,
          },
        }));

        setBookings(mapped);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchBookings();
  }, [API_BASE]);

  // dynamically calculate past/upcoming status
  const processedBookings = useMemo(() => {
    const now = new Date();

    return bookings.map((booking) => {
      const checkOutDate = new Date(booking.checkOut || booking.check_out_date);
      const status = checkOutDate < now ? "past" : "upcoming";

      const listing = booking.listing;
      const typeLabel =
        PROPERTY_TYPE_LABEL[listing.propertyType] ?? "Entire place";
      const location = listing.city
        ? `${typeLabel} in ${listing.city}`
        : typeLabel;
      const meta = buildMeta(listing);
      const amenitiesText = buildAmenitiesText(listing);
      const dateRange = buildDateRange(booking);
      const guestsCount =
        booking.guests != null ? booking.guests : listing.guest_capacity ?? 1;

      return {
        ...booking,
        status,
        listingId: listing.listing_id,
        title: listing.title,
        images: listing.images,
        avg_rating: listing.avg_rating,
        total_reviews: listing.total_reviews,
        amenities: listing.amenities,
        location,
        meta,
        amenitiesText,
        dateRange,
        guestsCount,
      };
    });
  }, [bookings]);

  const upcomingBookings = processedBookings.filter(
    (b) => b.status === "upcoming"
  );
  const pastBookings = processedBookings.filter((b) => b.status === "past");
  const activeList = tab === "upcoming" ? upcomingBookings : pastBookings;

  useEffect(() => setPage(1), [tab]);

  const totalPages = Math.max(1, Math.ceil(activeList.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = startIndex + PAGE_SIZE;
  const currentBookings = activeList.slice(startIndex, endIndex);

  const handlePrev = () => setPage((p) => Math.max(1, p - 1));
  const handleNext = () => setPage((p) => Math.min(totalPages, p + 1));

  const handleBookingClick = (booking) => {
    if (booking.listingId) navigate(`/listings/${booking.listingId}`);
  };

  const openCancelModal = (booking) => {
    setCancelBooking(booking);
    setCancelError("");
  };

  const closeCancelModal = () => {
    if (cancelSubmitting) return;
    setCancelBooking(null);
    setCancelError("");
  };

  const handleConfirmCancel = async () => {
    if (!cancelBooking?.booking_id) return;

    const bookingId = cancelBooking.booking_id;
    setCancelSubmitting(true);
    setCancelError("");

    try {
      const res = await fetch(`${API_BASE}/api/bookings/${bookingId}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!res.ok) {
        let message = "Failed to cancel booking.";
        try {
          const errorData = await res.json();
          if (errorData?.message) message = errorData.message;
        } catch {
          // ignore JSON parse error
        }
        setCancelError(message);
        setCancelSubmitting(false);
        return;
      }

      // success: remove from list + close modal
      setBookings((prev) => prev.filter((b) => b.booking_id !== bookingId));
      setCancelSubmitting(false);
      setCancelBooking(null);
      setRefundToastVisible(true);
    } catch (error) {
      console.error("Error cancelling booking:", error);
      setCancelError("Something went wrong. Please try again.");
      setCancelSubmitting(false);
    }
  };

  const openReviewModal = (booking) => {
    setReviewBooking(booking);
  };

  const closeReviewModal = () => {
    setReviewBooking(null);
  };

  if (loading) {
    return <FullPageSpinner />;
  }

  const hasAny = activeList.length > 0;

  return (
    <div className="body-container">
      <main className="home-container">
        <section className="bookings-hero-shell">
          <h1 className="bookings-heading">My Bookings</h1>
          <div className="bookings-tabs">
            <button
              type="button"
              className={`bookings-tab ${
                tab === "upcoming" ? "bookings-tab--active" : ""
              }`}
              onClick={() => setTab("upcoming")}
            >
              Upcoming bookings
            </button>
            <button
              type="button"
              className={`bookings-tab ${
                tab === "past" ? "bookings-tab--active" : ""
              }`}
              onClick={() => setTab("past")}
            >
              Past bookings
            </button>
          </div>
        </section>

        <section className="search-results-wrapper bookings-results-wrapper">
          {hasAny ? (
            <>
              {currentBookings.map((booking) => (
                <div key={booking.booking_id} className="search-listing-row">
                  {tab === "upcoming" ? (
                    <BookingCardUpcoming
                      booking={booking}
                      onCardClick={() => handleBookingClick(booking)}
                      onCancel={openCancelModal}
                    />
                  ) : (
                    <BookingCardPast
                      key={booking.booking_id}
                      booking={booking}
                      onCardClick={() => handleBookingClick(booking)}
                      onAddReview={openReviewModal}
                    />
                  )}
                  <div className="search-listing-divider" />
                </div>
              ))}

              <div className="search-pagination">
                <button
                  type="button"
                  className="search-page-button"
                  onClick={handlePrev}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                <span className="search-page-info">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  type="button"
                  className="search-page-button"
                  onClick={handleNext}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>

              {currentPage === totalPages && (
                <div className="search-end-of-results">End of results</div>
              )}
            </>
          ) : (
            <div className="search-empty-state">
              <h2>
                {tab === "upcoming"
                  ? "You don’t have any upcoming bookings yet."
                  : "You don’t have any past bookings yet."}
              </h2>
              <p>Book a stay to see it appear here.</p>
            </div>
          )}
        </section>
        {cancelBooking && (
          <div className="booking-modal-backdrop" onClick={closeCancelModal}>
            <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
              <h2 className="booking-modal-title">Cancel this booking?</h2>
              <p className="booking-modal-text">
                Are you sure you want to cancel your stay at{" "}
                <span className="booking-modal-listing">
                  {cancelBooking?.title ||
                    cancelBooking?.listing?.title ||
                    "this property"}
                </span>{" "}
                for the dates{" "}
                <span className="booking-modal-dates">
                  {cancelBooking?.dateRange}
                </span>
                ?
              </p>

              {cancelError && (
                <p className="booking-modal-error">{cancelError}</p>
              )}

              <div className="booking-modal-actions">
                <button
                  type="button"
                  className="booking-modal-btn booking-modal-btn--secondary"
                  onClick={closeCancelModal}
                  disabled={cancelSubmitting}
                >
                  Keep booking
                </button>
                <button
                  type="button"
                  className="booking-modal-btn booking-modal-btn--danger"
                  onClick={handleConfirmCancel}
                  disabled={cancelSubmitting}
                >
                  {cancelSubmitting ? "Cancelling..." : "Yes, cancel booking"}
                </button>
              </div>
            </div>
          </div>
        )}

        {reviewBooking && (
          <ReviewModal booking={reviewBooking} onClose={closeReviewModal} />
        )}

        {refundToastVisible && (
          <div className="booking-toast" role="status">
            <div className="booking-toast-icon-wrap">
              <HiOutlineCheckCircle className="booking-toast-icon" />
            </div>
            <div className="booking-toast-text">
              <p className="booking-toast-title">Refund initiated</p>
              <p className="booking-toast-message">
                Refund for this booking has been initiated. A confirmation email
                has been sent.
              </p>
            </div>
            <button
              type="button"
              className="booking-toast-close"
              onClick={() => setRefundToastVisible(false)}
              aria-label="Dismiss notification"
            >
              ×
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
