import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { HiOutlineCheckCircle } from "react-icons/hi";

import useListings from "../hooks/useListings.js";
import {
  buildListingModels,
  filterAndSortListings,
} from "../utils/searchResults.js";

import AdminListingsSearchBar from "../components/AdminPages/SearchBar/AdminListingsSearchBar.jsx";
import FilterBar from "../components/GuestPages/FilterBar/FilterBar.jsx";
import AdminListingCard from "../components/AdminPages/ListingCard/AdminListingCard.jsx";
import FullPageSpinner from "../components/FullPageSpinner.jsx";

import "../(guest)/Home/home.css";
import "./AdminListings.css";

const PAGE_SIZE = 10;

export default function AdminListings() {
  const API_BASE = import.meta.env.VITE_API_BASE;
  const navigate = useNavigate();

  const { alllistings, loading, error } = useListings(API_BASE);

  const [searchParams, setSearchParams] = useState({
    location: "",
    checkIn: null,
    checkOut: null,
    guests: 1,
  });

  const [rawFilters, setRawFilters] = useState({
    minPrice: null,
    maxPrice: null,
    placeType: "any",
    beds: 1,
    bedrooms: 1,
    bathrooms: 1,
    sortBy: "recommended",
  });

  const [page, setPage] = useState(1);
  const [hasSearched, setHasSearched] = useState(true);

  const [deletedListingIds, setDeletedListingIds] = useState([]);
  const [deleteListing, setDeleteListing] = useState(null);
  const [deleteSubmitting, setDeleteSubmitting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [deleteToastVisible, setDeleteToastVisible] = useState(false);

  /* ======================================================
     ADMIN → DELETE LISTING
  ====================================================== */
  const openDeleteModal = (listing) => {
    setDeleteListing(listing);
    setDeleteError("");
  };

  const closeDeleteModal = () => {
    if (deleteSubmitting) return;
    setDeleteListing(null);
    setDeleteError("");
  };

  const handleConfirmDelete = async () => {
    if (!deleteListing?.listing_id) return;

    const listingId = deleteListing.listing_id;
    setDeleteSubmitting(true);
    setDeleteError("");

    try {
      const res = await fetch(`${API_BASE}/api/listings/admin/${listingId}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!res.ok) {
        let message = "Failed to delete listing.";
        try {
          const errorData = await res.json();
          if (errorData?.message) message = errorData.message;
          if (errorData?.error) message = errorData.error;
        } catch {}
        setDeleteError(message);
        setDeleteSubmitting(false);
        return;
      }

      setDeletedListingIds((prev) => [...prev, listingId]);
      setDeleteSubmitting(false);
      setDeleteListing(null);
      setDeleteToastVisible(true);
    } catch (err) {
      console.error("Delete error:", err);
      setDeleteError("Something went wrong. Please try again.");
      setDeleteSubmitting(false);
    }
  };

  /* ======================================================
     ADMIN → MESSAGE HOST (FINAL FIX)
  ====================================================== */
  const handleMessageHost = async (listing) => {
    try {
      const res = await fetch(`${API_BASE}/api/conversations/start`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: listing.host_id }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Unable to start conversation");
        return;
      }

      const conversationID = String(data.conversationID);

      // PICK THE BEST POSSIBLE HOST NAME
      const hostName =listing.host_first_name

      const threadData = {
        id: conversationID,
        conversationID,
        name: hostName,
        avatar: listing.host_avatar || null,
        messages: [],
      };

      // Send temporary thread to useConversations()
      window.__bnbnetThreadData = threadData;

      // Open chat
      window.dispatchEvent(
        new CustomEvent("bnbnet:adminOpenConversation", {
          detail: { conversationID, threadData },
        })
      );
    } catch (err) {
      console.error("Admin messaging failed:", err);
    }
  };

  /* ======================================================
     FILTERING / SEARCHING / PAGINATION
  ====================================================== */

  const listingModels = useMemo(
    () => buildListingModels(alllistings),
    [alllistings]
  );

  const listings = useMemo(
    () =>
      listingModels.filter((l) => !deletedListingIds.includes(l.listing_id)),
    [listingModels, deletedListingIds]
  );

  const matchingListings = useMemo(
    () => filterAndSortListings(listings, rawFilters, searchParams),
    [listings, rawFilters, searchParams]
  );

  const totalPages = Math.max(
    1,
    Math.ceil(matchingListings.length / PAGE_SIZE)
  );
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const currentListings = matchingListings.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  const handleListingClick = (id) => {
    navigate(`/listings/${id}`, {
      state: {
        checkIn: searchParams.checkIn,
        checkOut: searchParams.checkOut,
        guests: searchParams.guests,
      },
    });
  };

  const handleSearch = (params) => {
    setSearchParams((prev) => ({ ...prev, ...params }));
    setPage(1);
    setHasSearched(true);
  };

  const handleFilterChange = (newFilters) => {
    setRawFilters((prev) => ({ ...prev, ...newFilters }));
    setPage(1);
  };

  const handlePrev = () => setPage((p) => Math.max(1, p - 1));
  const handleNext = () => setPage((p) => Math.min(totalPages, p + 1));

  if (loading) return <FullPageSpinner />;
  if (error) return <p className="error-text">{error}</p>;

  /* ======================================================
     RENDER
  ====================================================== */
  return (
    <div className="body-container admin-listings-page">
      <main className="home-container admin-listings-main home--search-mode">

        <div className="home-searchbar-shell admin-listings-searchbar-shell">
          <AdminListingsSearchBar
            value={searchParams.location}
            onChange={(location) =>
              setSearchParams((prev) => ({ ...prev, location }))
            }
            onSubmit={(location) =>
              handleSearch({ ...searchParams, location })
            }
          />
        </div>

        <section className="home-results-shell admin-listings-results-shell">
          <FilterBar onChange={handleFilterChange} />

          <section className="search-results-wrapper">
            {hasSearched && matchingListings.length > 0 ? (
              <>
                {currentListings.map((listing) => (
                  <div key={listing.listing_id} className="search-listing-row">
                    <AdminListingCard
                      listing={listing}
                      onClick={() => handleListingClick(listing.listing_id)}
                      onDelete={() => openDeleteModal(listing)}
                      onMessageHost={() => handleMessageHost(listing)}
                    />
                    <div className="search-listing-divider" />
                  </div>
                ))}

                <div className="search-pagination">
                  <button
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
                    className="search-page-button"
                    onClick={handleNext}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </button>
                </div>
              </>
            ) : (
              <div className="search-empty-state">
                <h2>No listings match your filters yet</h2>
                <p>Try clearing some filters or widening your search.</p>
              </div>
            )}
          </section>
        </section>

        {/* DELETE MODAL */}
        {deleteListing && (
          <div className="booking-modal-backdrop" onClick={closeDeleteModal}>
            <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
              <h2 className="booking-modal-title">Delete this listing?</h2>
              <p className="booking-modal-text">
                Are you sure you want to permanently delete{" "}
                <span className="booking-modal-listing">
                  {deleteListing.title}
                </span>
                ?
              </p>

              {deleteError && (
                <p className="booking-modal-error">{deleteError}</p>
              )}

              <div className="booking-modal-actions">
                <button
                  className="booking-modal-btn booking-modal-btn--secondary"
                  onClick={closeDeleteModal}
                  disabled={deleteSubmitting}
                >
                  Keep listing
                </button>

                <button
                  className="booking-modal-btn booking-modal-btn--danger"
                  onClick={handleConfirmDelete}
                  disabled={deleteSubmitting}
                >
                  {deleteSubmitting ? "Deleting..." : "Yes, delete listing"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* DELETE TOAST */}
        {deleteToastVisible && (
          <div className="booking-toast" role="status">
            <div className="booking-toast-icon-wrap">
              <HiOutlineCheckCircle className="booking-toast-icon" />
            </div>
            <div className="booking-toast-text">
              <p className="booking-toast-title">Listing deleted</p>
              <p className="booking-toast-message">
                This listing has been removed.
              </p>
            </div>
            <button
              className="booking-toast-close"
              onClick={() => setDeleteToastVisible(false)}
            >
              ×
            </button>
          </div>
        )}

      </main>
    </div>
  );
}
