import React, { useState, useEffect } from "react";
import { FaSearch, FaSlidersH } from "react-icons/fa";
import CalendarModal from "../Calendar/Calendar";
import "./SearchBar.css";

const formatDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Add dates";

export default function SearchBar({ onSearch }) {
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [guests, setGuests] = useState(1);

  const [showLocationSuggestions, setShowLocationSuggestions] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showGuests, setShowGuests] = useState(false);

  const [suggestions, setSuggestions] = useState([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);

  const [autoUpdate, setAutoUpdate] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (!location || location.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    let cancelled = false;
    setIsLoadingSuggestions(true);

    const timeoutId = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(
            location
          )}&format=json&apiKey=1f57ced3b06d418484646e394a9172eb`
        );
        const data = await res.json();
        if (cancelled) return;

        const results = (data?.results || [])
          .map((item) => ({
            id: item.place_id,
            city: item.city,
            country: item.country,
            countryCode: item.country_code?.toUpperCase(),
          }))
          .filter((item) => item.city && item.city.trim() !== "");

        setSuggestions(results.slice(0, 5));
      } catch (err) {
        console.error("Error fetching location suggestions:", err);
        if (!cancelled) setSuggestions([]);
      } finally {
        if (!cancelled) setIsLoadingSuggestions(false);
      }
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [location]);

  const handleDatesChange = (start, end) => {
    setCheckIn(start);
    setCheckOut(end);
  };

  const closeAllPopups = () => {
    setShowGuests(false);
    setShowCalendar(false);
    setShowLocationSuggestions(false);
    setShowFilters(false);
  };

  const handleSearchClick = () => {
    const filters = { location, checkIn, checkOut, guests };
    closeAllPopups();
    onSearch?.(filters);
    setAutoUpdate(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (!onSearch || !autoUpdate) return;
    const filters = { checkIn, checkOut, guests };
    onSearch(filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkIn, checkOut, guests, autoUpdate]);

  return (
    <section className="searchbar-section">
      {(showGuests || showLocationSuggestions || showFilters) && (
        <div className="searchbar-overlay" onClick={closeAllPopups} />
      )}

      <div className="searchbar-outer">
        <div className="searchbar-inner">
          {/* LOCATION */}
          <div className="searchbar-location-wrapper">
            <div className="searchbar-field searchbar-field--location">
              <span className="searchbar-label">Location</span>
              <input
                className="searchbar-input"
                placeholder="Where to?"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onFocus={() => setShowLocationSuggestions(true)}
                onBlur={() =>
                  setTimeout(() => setShowLocationSuggestions(false), 150)
                }
              />
            </div>

            {showLocationSuggestions && (
              <ul className="searchbar-suggestions">
                {isLoadingSuggestions ? (
                  <li className="searchbar-suggestion-item searchbar-suggestion-item--empty">
                    Searching…
                  </li>
                ) : suggestions.length > 0 ? (
                  suggestions.map((item) => (
                    <li
                      key={item.id}
                      className="searchbar-suggestion-item"
                      onMouseDown={() => {
                        setLocation(`${item.city}`);
                        setShowLocationSuggestions(false);
                      }}
                    >
                      {item.city}, {item.countryCode}
                    </li>
                  ))
                ) : (
                  <li className="searchbar-suggestion-item searchbar-suggestion-item--empty">
                    No matches
                  </li>
                )}
              </ul>
            )}
          </div>

          <div className="searchbar-divider" />

          {/* CHECK IN */}
          <button
            type="button"
            className="searchbar-field searchbar-field--date"
            onClick={() => {
              setShowCalendar(true);
              setShowGuests(false);
            }}
          >
            <span className="searchbar-label">Check in</span>
            <span className="searchbar-value">{formatDate(checkIn)}</span>
          </button>

          <div className="searchbar-divider" />

          {/* CHECK OUT */}
          <button
            type="button"
            className="searchbar-field searchbar-field--date"
            onClick={() => {
              setShowCalendar(true);
              setShowGuests(false);
            }}
          >
            <span className="searchbar-label">Check out</span>
            <span className="searchbar-value">{formatDate(checkOut)}</span>
          </button>

          <div className="searchbar-divider" />

          {/* GUESTS */}
          <button
            type="button"
            className="searchbar-field searchbar-field--guests"
            onClick={(e) => {
              e.stopPropagation();
              setShowGuests((prev) => !prev);
              setShowCalendar(false);
            }}
          >
            <span className="searchbar-label">Guests</span>
            <span className="searchbar-value">
              {guests
                ? `${guests} guest${guests > 1 ? "s" : ""}`
                : "Add guests"}
            </span>
          </button>

          {/* SEARCH BUTTON */}
          <div className="search-buttons">
            <button
              type="button"
              className="searchbar-search-btn"
              onClick={handleSearchClick}
            >
              <FaSearch className="searchbar-search-icon" />
            </button>

            <button
              type="button"
              className="searchbar-filter-btn"
              onClick={() => {
                setShowFilters(true);
                setShowGuests(false);
                setShowCalendar(false);
              }}
            >
              <FaSlidersH className="searchbar-filter-icon" />
            </button>
          </div>
          {/* GUEST POPOVER */}
          {showGuests && (
            <div
              className="searchbar-popover searchbar-popover--guests"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="popover-row">
                <div className="popover-text">
                  <span className="popover-title">Guests</span>
                  <span className="popover-subtitle">How many people?</span>
                </div>
                <div className="popover-counter">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  >
                    −
                  </button>
                  <span>{guests}</span>
                  <button type="button" onClick={() => setGuests((g) => g + 1)}>
                    +
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {showFilters && (
        <div className="searchbar-filters-panel">
          <div className="searchbar-filters-header">
            <span className="searchbar-filters-title">Filters</span>
            <button
              type="button"
              className="searchbar-filters-close"
              onClick={() => setShowFilters(false)}
            >
              ✕
            </button>
          </div>

          <div className="searchbar-filters-body">
            {/* Dates row */}
            <div className="searchbar-filters-group">
              <button
                type="button"
                className="searchbar-filters-field"
                onClick={() => {
                  setShowCalendar(true);
                }}
              >
                <span className="searchbar-filters-label">Check in</span>
                <span className="searchbar-filters-value">
                  {formatDate(checkIn)}
                </span>
              </button>

              <button
                type="button"
                className="searchbar-filters-field"
                onClick={() => {
                  setShowCalendar(true);
                }}
              >
                <span className="searchbar-filters-label">Check out</span>
                <span className="searchbar-filters-value">
                  {formatDate(checkOut)}
                </span>
              </button>
            </div>

            {/* Guests row */}
            <div className="searchbar-filters-group searchbar-filters-guests">
              <div className="searchbar-filters-guests-text">
                <span className="searchbar-filters-label">Guests</span>
                <span className="searchbar-filters-subtitle">
                  How many people?
                </span>
              </div>

              <div className="searchbar-filters-counter">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                >
                  −
                </button>
                <span>{guests}</span>
                <button type="button" onClick={() => setGuests((g) => g + 1)}>
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="searchbar-filters-footer">
            <button
              type="button"
              className="searchbar-filters-apply"
              onClick={() => {
                setShowFilters(false);
                handleSearchClick();
              }}
            >
              Apply filters
            </button>
          </div>
        </div>
      )}

      {/* CALENDAR MODAL */}
      <CalendarModal
        isOpen={showCalendar}
        onClose={() => setShowCalendar(false)}
        checkIn={checkIn}
        checkOut={checkOut}
        onChangeDates={(start, end) => handleDatesChange(start, end)}
      />
    </section>
  );
}
