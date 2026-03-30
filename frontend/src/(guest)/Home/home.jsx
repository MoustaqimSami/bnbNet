import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import useListings from "../../hooks/useListings.js";

import ListingCard from "../../components/GuestPages/ListingCard/ListingCard.jsx";
import SearchBar from "../../components/GuestPages/SearchBar/SearchBar.jsx";
import FilterBar from "../../components/GuestPages/FilterBar/FilterBar.jsx";
import HeroSection from "../../components/GuestPages/HeroSection/HeroSection.jsx";
import FutureGetaways from "../../components/GuestPages/FutureGetaways/FutureGetaways.jsx";
import PopularPicks from "../../components/GuestPages/PopularPicks/PopularPicks.jsx";
import FullPageSpinner from "../../components/FullPageSpinner.jsx";

import {
  buildListingModels,
  filterAndSortListings,
} from "../../utils/searchResults.js";

import "./home.css";

// ============================================================
// Helpers
// ============================================================

const PAGE_SIZE = 10;

// ============================================================
// Main Component
// ============================================================

export default function SearchResultsPage() {
  const API_BASE = import.meta.env.VITE_API_BASE;

  const { alllistings, loading, error } = useListings(API_BASE);

  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearchMode, setIsSearchMode] = useState(false);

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
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ============================================================
  // Build card metadata
  // ============================================================

  const listings = useMemo(
    () => buildListingModels(alllistings),
    [alllistings]
  );

  // ============================================================
  // SEARCH / FILTER LOGIC
  // ============================================================

  const matchingListings = useMemo(
    () => filterAndSortListings(listings, rawFilters, searchParams),
    [listings, rawFilters, searchParams]
  );

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(matchingListings.length / PAGE_SIZE)
  );
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = startIndex + PAGE_SIZE;
  const currentListings = matchingListings.slice(startIndex, endIndex);

  // ============================================================
  // Handlers
  // ============================================================

  const handleListingClick = (id) => {
    scrollToTop();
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
    if (!isSearchMode) setIsSearchMode(true);
  };

  const handleFilterChange = (newFilters) => {
    setRawFilters((prev) => ({ ...prev, ...newFilters }));
    setPage(1);
  };

  const handleDestinationClick = (city) => {
    handleSearch({
      location: city,
      checkIn: searchParams.checkIn,
      checkOut: searchParams.checkOut,
      guests: searchParams.guests,
    });
  };

  const handleShowMoreStays = () => {
    handleSearch({
      location: "",
      checkIn: null,
      checkOut: null,
      guests: searchParams.guests || 1,
    });
  };

  const handlePopularClick = (listing) => {
    handleListingClick(listing.listing_id);
  };

  const handlePrev = () => {
    scrollToTop();
    setPage((p) => Math.max(1, p - 1));
  }
  const handleNext = () => {
    scrollToTop();
    setPage((p) => Math.min(totalPages, p + 1));
  }

  // ============================================================
  // RENDER
  // ============================================================
  if (loading) {
    return <FullPageSpinner />;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }
  return (
    <div className="body-container">
      <main
        className={`home-container ${isSearchMode ? "home--search-mode" : ""}`}
      >
        <div className="home-hero-shell">
          <HeroSection onShowMore={handleShowMoreStays} />
        </div>

        <div className="home-searchbar-shell">
          <SearchBar onSearch={handleSearch} />
        </div>

        {!isSearchMode && (
          <>
            <div className="home-future-shell">
              <FutureGetaways onDestinationClick={handleDestinationClick} />
            </div>

            <div className="home-popular-shell">
              <PopularPicks onPropertyClick={handlePopularClick} />
            </div>
          </>
        )}

        {isSearchMode && (
          <section className="home-results-shell">
            <FilterBar onChange={handleFilterChange} />

            <section className="search-results-wrapper">
              {hasSearched ? (
                matchingListings.length > 0 ? (
                  <>
                    {currentListings.map((listing) => (
                      <div
                        key={listing.listing_id}
                        className="search-listing-row"
                      >
                        <ListingCard
                          listing={listing}
                          onClick={() => handleListingClick(listing.listing_id)}
                        />
                        <div className="search-listing-divider" />
                      </div>
                    ))}

                    {currentPage === totalPages && (
                      <div className="search-end-of-results">
                        End of results
                      </div>
                    )}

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
                  </>
                ) : (
                  <div className="search-empty-state">
                    <h2>No results found</h2>
                    <p>Try adjusting your filters.</p>
                  </div>
                )
              ) : (
                <div className="search-empty-state">
                  <h2>Start your search</h2>
                  <p>Choose a location, dates, and guests to begin.</p>
                </div>
              )}
            </section>
          </section>
        )}
      </main>
    </div>
  );
}
