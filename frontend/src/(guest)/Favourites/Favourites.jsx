import React, { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import ListingCard from "../../components/GuestPages/ListingCard/ListingCard";
import useListings from "../../hooks/useListings.js";
import FullPageSpinner from "../../components/FullPageSpinner.jsx";

import "../Home/home.css";
import "./Favourites.css";

const PROPERTY_TYPE_LABEL = {
  Entire: "Entire home",
  Private: "Private room",
  Shared: "Shared room",
};

const buildMeta = (listing) => {
  const { guest_capacity, beds, baths, propertyType } = listing;

  const guestsSegment = `${guest_capacity} guests`;
  const bedsSegment = `${beds} bed${beds > 1 ? "s" : ""}`;
  const bathsSegment = `${baths} bath${baths > 1 ? "s" : ""}`;
  const typeLabel = PROPERTY_TYPE_LABEL[propertyType] ?? "Entire place";

  return `${guestsSegment} · ${typeLabel} · ${bedsSegment} · ${bathsSegment}`;
};

const buildAmenitiesText = (listing, maxToShow = 4) => {
  if (!Array.isArray(listing.amenities)) return "";
  return listing.amenities.slice(0, maxToShow).join(" · ");
};

export default function Favourites() {
  const API_BASE = import.meta.env.VITE_API_BASE;
  const navigate = useNavigate();

  const [favorites, setFavorites] = useState([]);
  const [user, setUser] = useState(null);
  const [loadingFavs, setLoadingFavs] = useState(true);

  const {
    alllistings,
    loading: loadingListings,
    error,
  } = useListings(API_BASE);

  useEffect(() => {
    async function checkUser() {
      try {
        const res = await fetch(`${API_BASE}/api/auth/me`, {
          method: "GET",
          credentials: "include",
        });

        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch {
        setUser(null);
      }
    }

    checkUser();
  }, []);

  useEffect(() => {
    async function loadFavorites() {
      if (!user) {
        setLoadingFavs(false);
        return;
      }

      try {
        const res = await fetch(`${API_BASE}/api/favorites`, {
          method: "GET",
          credentials: "include",
        });

        const data = await res.json();
        setFavorites(data || []);
      } catch (err) {
        console.error("Error fetching favorites:", err);
      }

      setLoadingFavs(false);
    }

    loadFavorites();
  }, [user]);

  const favouriteListings = useMemo(() => {
    if (!Array.isArray(alllistings) || !Array.isArray(favorites)) return [];

    return favorites
      .map((fav) =>
        alllistings.find((listing) => listing.listing_id === fav.listing_id)
      )
      .filter(Boolean)
      .map((listing) => ({
        ...listing,
        location: `${
          PROPERTY_TYPE_LABEL[listing.propertyType] ?? "Entire place"
        } in ${listing.city}`,
        meta: buildMeta(listing),
        amenitiesText: buildAmenitiesText(listing),
        price: listing.price_per_night,
      }));
  }, [alllistings, favorites]);

  const PAGE_SIZE = 10;
  const [page, setPage] = useState(1);

  const totalPages = Math.max(
    1,
    Math.ceil(favouriteListings.length / PAGE_SIZE)
  );
  const currentPage = Math.min(page, totalPages);
  const currentListings = favouriteListings.slice(
    (currentPage - 1) * PAGE_SIZE,
    (currentPage - 1) * PAGE_SIZE + PAGE_SIZE
  );

  const handleListingClick = (id) => {
    navigate(`/listings/${id}`);
  };

  if (loadingListings || loadingFavs) return <FullPageSpinner />;
  if (!user) return <p>Please log in to view favorites.</p>;
  if (error) return <p className="error-text">{error}</p>;

  return (
    <div className="body-container">

      <main className="home-container">
        <div className="favourites-hero-shell">
          <h1 className="favourites-heading">My Favourites</h1>
        </div>

        {favouriteListings.length > 0 ? (
          <section className="search-results-wrapper favourites-results-wrapper">
            {currentListings.map((listing) => (
              <div key={listing.listing_id} className="search-listing-row">
                <ListingCard
                  listing={listing}
                  onClick={() => handleListingClick(listing.listing_id)}
                  // REMOVE INSTANTLY WHEN UNFAVOURITED
                  onUnfavourite={(id) =>
                    setFavorites((prev) =>
                      prev.filter((f) => f.listing_id !== id)
                    )
                  }
                />

                <div className="search-listing-divider" />
              </div>
            ))}

            <div className="search-pagination">
              <button
                type="button"
                className="search-page-button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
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
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          </section>
        ) : (
          <section className="favourites-empty">
            <div className="favourites-empty-icon">
              <span className="favourites-empty-x">×</span>
            </div>
            <p className="favourites-empty-text">
              You don’t have any favorites at the moment…
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
