import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiOutlineCheckCircle } from "react-icons/hi";

import FullPageSpinner from "../../components/FullPageSpinner.jsx";
import AdminBookingCard from "../../components/AdminPages/BookingCard/AdminBookingCard.jsx";
import AdminBookingsSearchBar from "../../components/AdminPages/SearchBar/AdminBookingsSearchBar.jsx";

import "../../(guest)/Home/home.css";
import "./AdminBookings.css";

const PAGE_SIZE = 10;

export default function AdminBookings() {
  const API_BASE = import.meta.env.VITE_API_BASE;
  const navigate = useNavigate();

  const [rawBookings, setRawBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);

  const [cancelBooking, setCancelBooking] = useState(null);
  const [cancelSubmitting, setCancelSubmitting] = useState(false);
  const [cancelError, setCancelError] = useState("");
  const [refundToastVisible, setRefundToastVisible] = useState(false);

  /* ============================================================
     FETCH ALL BOOKINGS (ADMIN)
  ============================================================ */
  useEffect(() => {
    async function fetchAllBookings() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(`${API_BASE}/api/bookings/admin/all`, {
          credentials: "include",
        });

        if (!res.ok) throw new Error("Failed to fetch admin bookings");

        const data = await res.json();
        setRawBookings(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchAllBookings();
  }, [API_BASE]);

  /* ============================================================
     MAP + TRANSFORM BOOKINGS INTO UI MODEL
  ============================================================ */
  const processedBookings = useMemo(() => {
    return rawBookings.map((b) => {
      const typeLabel =
        {
          Entire: "Entire home",
          Private: "Private room",
          Shared: "Shared room",
        }[b.propertyType] || "Entire place";

      return {
        booking_id: b.booking_id,

        // HOST INFO
        host_id: b.host_id,
        host_name: `${b.host_first_name}`,
        host_avatar: b.host_avatar,

        // GUEST INFO
        guest_id: b.user_id,
        guest_name: `${b.user_first_name}`,
        guest_avatar: b.user_avatar,

        // LISTING INFO
        title: b.title,
        city: b.city,
        location: `${typeLabel} in ${b.city}`,
        meta: `${b.guest_capacity} guests · ${typeLabel} · ${b.beds} beds · ${b.baths} bath`,
        amenities: b.amenities,
        images: b.images,
        avg_rating: b.avg_rating,
        total_reviews: b.total_reviews,

        // BOOKING INFO
        dateRange: `${formatDate(b.check_in_date)} - ${formatDate(b.check_out_date)}`,
        guestsCount: b.guestsNo,
        listingId: b.listing_id,
      };
    });
  }, [rawBookings]);

  function formatDate(d) {
    if (!d) return "";
    const dd = new Date(d);
    return dd.toLocaleDateString("en-CA", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  /* ============================================================
     CANCEL BOOKING
  ============================================================ */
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

    try {
      const res = await fetch(`${API_BASE}/api/bookings/admin/${bookingId}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await res.json();
      if (!res.ok) return setCancelError(data.error || "Failed to cancel");

      // Remove from UI
      setRawBookings((prev) => prev.filter((b) => b.booking_id !== bookingId));
      setCancelBooking(null);
      setRefundToastVisible(true);
    } catch (err) {
      setCancelError("Something went wrong.");
    } finally {
      setCancelSubmitting(false);
    }
  };

  /* ============================================================
     SEARCH BAR FILTERING
  ============================================================ */
  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return processedBookings;

    return processedBookings.filter((b) => {
      return (
        b.title.toLowerCase().includes(q) ||
        b.location.toLowerCase().includes(q) ||
        b.host_name.toLowerCase().includes(q) ||
        b.guest_name.toLowerCase().includes(q)
      );
    });
  }, [processedBookings, searchQuery]);

  /* ============================================================
     PAGINATION
  ============================================================ */
  const totalPages = Math.max(1, Math.ceil(filteredBookings.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const currentBookings = filteredBookings.slice(startIndex, startIndex + PAGE_SIZE);

  /* ============================================================
     MESSAGE HOST
  ============================================================ */
  const handleMsgHost = async (b) => {
    if (!b.host_id) return alert("Host ID missing.");

    try {
      const res = await fetch(`${API_BASE}/api/conversations/start`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: b.host_id }),
      });

      const data = await res.json();
      if (!res.ok) return alert(data.error || "Could not start conversation");

      window.dispatchEvent(
        new CustomEvent("bnbnet:adminOpenConversation", {
          detail: {
            conversationID: data.conversationID,
            threadData: {
              id: data.conversationID,
              name: b.host_name,
              avatar: b.host_avatar,
              messages: [],
            },
          },
        })
      );
    } catch (err) {
      console.error("Message host error:", err);
    }
  };

  /* ============================================================
     MESSAGE GUEST
  ============================================================ */
  const handleMsgGuest = async (b) => {
    if (!b.guest_id) return alert("Guest ID missing.");

    try {
      const res = await fetch(`${API_BASE}/api/conversations/start`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: b.guest_id }),
      });

      const data = await res.json();
      if (!res.ok) return alert(data.error || "Could not start conversation");

      window.dispatchEvent(
        new CustomEvent("bnbnet:adminOpenConversation", {
          detail: {
            conversationID: data.conversationID,
            threadData: {
              id: data.conversationID,
              name: b.guest_name,
              avatar: b.guest_avatar,
              messages: [],
            },
          },
        })
      );
    } catch (err) {
      console.error("Message guest error:", err);
    }
  };

  /* ============================================================
     RENDER
  ============================================================ */
  if (loading) return <FullPageSpinner />;

  if (error) {
    return (
      <div className="admin-bookings-page">
        <p style={{ paddingTop: "120px", textAlign: "center" }}>{error}</p>
      </div>
    );
  }

  return (
    <div className="body-container admin-bookings-page">
      <main className="home-container admin-bookings-main home--search-mode">
        {/* SEARCH BAR */}
        <section className="admin-bookings-searchbar-shell">
          <AdminBookingsSearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onSubmit={setSearchQuery}
          />
        </section>

        {/* RESULTS */}
        <section className="admin-bookings-results-shell">
          {currentBookings.length === 0 ? (
            <div className="admin-search-empty">
              <h2>No bookings found</h2>
              <p>Try adjusting your search</p>
            </div>
          ) : (
            currentBookings.map((booking, index) => (
              <div key={`${booking.booking_id}-${index}`} className="search-listing-row">
                <AdminBookingCard
                  booking={booking}
                  onCardClick={() => navigate(`/listings/${booking.listingId}`)}
                  onCancel={() => openCancelModal(booking)}
                  onMessageHost={() => handleMsgHost(booking)}
                  onMessageGuest={() => handleMsgGuest(booking)}
                />
                <div className="search-divider" />
              </div>
            ))
          )}

          {/* PAGINATION */}
          {filteredBookings.length > PAGE_SIZE && (
            <div className="admin-search-pagination">
              <button
                className="admin-search-page-btn"
                disabled={currentPage === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Prev
              </button>

              <span className="admin-search-page-info">
                Page {currentPage} of {totalPages}
              </span>

              <button
                className="admin-search-page-btn"
                disabled={currentPage === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
              </button>
            </div>
          )}
        </section>

        {/* CANCEL MODAL */}
        {cancelBooking && (
          <div className="booking-modal-backdrop" onClick={closeCancelModal}>
            <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
              <h2 className="booking-modal-title">Cancel this booking?</h2>
              <p className="booking-modal-text">
                Cancel stay at <b>{cancelBooking.title}</b> for{" "}
                <b>{cancelBooking.dateRange}</b>?
              </p>

              {cancelError && <p className="booking-modal-error">{cancelError}</p>}

              <div className="booking-modal-actions">
                <button
                  className="booking-modal-btn booking-modal-btn--secondary"
                  onClick={closeCancelModal}
                  disabled={cancelSubmitting}
                >
                  Keep booking
                </button>
                <button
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

        {/* SUCCESS TOAST */}
        {refundToastVisible && (
          <div className="booking-toast">
            <div className="booking-toast-icon-wrap">
              <HiOutlineCheckCircle className="booking-toast-icon" />
            </div>
            <div className="booking-toast-text">
              <p className="booking-toast-title">Refund initiated</p>
              <p className="booking-toast-message">A refund email has been sent.</p>
            </div>
            <button
              className="booking-toast-close"
              onClick={() => setRefundToastVisible(false)}
            >
              ×
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
