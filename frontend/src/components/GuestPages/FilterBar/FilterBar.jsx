import React, { useState } from "react";
import { FaChevronDown, FaSlidersH } from "react-icons/fa";
import "./FilterBar.css";

export default function FilterBar({ onChange }) {
    const [showPrice, setShowPrice] = useState(false);
    const [showPlaceType, setShowPlaceType] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [showSort, setShowSort] = useState(false);

    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const [placeType, setPlaceType] = useState("any");

    const [beds, setBeds] = useState(1);
    const [bedrooms, setBedrooms] = useState(1);
    const [bathrooms, setBathrooms] = useState(1);

    const [sortBy, setSortBy] = useState("recommended");

    const anyOpen = showPrice || showPlaceType || showFilters || showSort;

    const closeAll = () => {
        setShowPrice(false);
        setShowPlaceType(false);
        setShowFilters(false);
        setShowSort(false);
    };

    const emitChange = () => {
        onChange?.({
            minPrice: minPrice ? Number(minPrice) : null,
            maxPrice: maxPrice ? Number(maxPrice) : null,
            placeType,
            beds,
            bedrooms,
            bathrooms,
            sortBy,
        });
    };

    const handleApply = () => {
        emitChange();
        closeAll();
    };

    // Pill labels

    let priceLabel = "Price";
    if (minPrice && maxPrice) {
        priceLabel = `$${minPrice} – $${maxPrice}`;
    } else if (minPrice && !maxPrice) {
        priceLabel = `From $${minPrice}`;
    } else if (!minPrice && maxPrice) {
        priceLabel = `Up to $${maxPrice}`;
    }

    const placeTypeLabelMap = {
        any: "Type of place",
        entire: "Entire place",
        private: "Private room",
        shared: "Shared room",
    };
    const placeTypeLabel = placeTypeLabelMap[placeType] || "Type of place";

    const sortLabelMap = {
        recommended: "Sort by",
        price_asc: "Price (low to high)",
        price_desc: "Price (high to low)",
        rating_desc: "Rating (high to low)",
        reviews_desc: "Most reviewed",
    };
    const sortPillLabel = sortLabelMap[sortBy] || "Sort by";

    const SORT_OPTIONS = [
        { key: "recommended", label: "Recommended" },
        { key: "price_asc", label: "Price (low to high)" },
        { key: "price_desc", label: "Price (high to low)" },
        { key: "rating_desc", label: "Rating (high to low)" },
        { key: "reviews_desc", label: "Most reviewed" },
    ];

    return (
        <section className="filters-section">
            {anyOpen && <div className="filters-overlay" onClick={closeAll} />}

            <div className="filters-inner">
                <div className="filters-left">
                    {/* PRICE */}
                    <div className="filter-pill-wrapper">
                        <button
                            type="button"
                            className={`filter-pill ${showPrice ? "filter-pill--active" : ""}`}
                            onClick={() => {
                                setShowPrice((prev) => !prev);
                                setShowPlaceType(false);
                                setShowFilters(false);
                                setShowSort(false);
                            }}
                        >
                            <span className="filter-pill-text">{priceLabel}</span>
                            <FaChevronDown className="filter-pill-icon" />
                        </button>

                        {showPrice && (
                            <div className="filter-popover filter-popover--price">
                                <div className="filter-popover-header">
                                    <span className="filter-popover-title">Price range</span>
                                    <span className="filter-popover-subtitle">per night (CAD)</span>
                                </div>
                                <div className="filter-price-inputs">
                                    <div className="filter-input-group">
                                        <label>Min</label>
                                        <div className="filter-input-wrapper">
                                            <span className="filter-input-prefix">$</span>
                                            <input
                                                type="number"
                                                min="0"
                                                value={minPrice}
                                                onChange={(e) => setMinPrice(e.target.value)}
                                                placeholder="Any"
                                            />
                                        </div>
                                    </div>
                                    <span className="filter-price-separator">—</span>
                                    <div className="filter-input-group">
                                        <label>Max</label>
                                        <div className="filter-input-wrapper">
                                            <span className="filter-input-prefix">$</span>
                                            <input
                                                type="number"
                                                min="0"
                                                value={maxPrice}
                                                onChange={(e) => setMaxPrice(e.target.value)}
                                                placeholder="Any"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="filter-popover-footer">
                                    <button
                                        type="button"
                                        className="filter-link-button"
                                        onClick={() => {
                                            setMinPrice("");
                                            setMaxPrice("");
                                            emitChange();
                                        }}
                                    >
                                        Clear
                                    </button>
                                    <button
                                        type="button"
                                        className="filter-primary-button"
                                        onClick={handleApply}
                                    >
                                        Apply
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* TYPE OF PLACE */}
                    <div className="filter-pill-wrapper">
                        <button
                            type="button"
                            className={`filter-pill ${showPlaceType ? "filter-pill--active" : ""
                                }`}
                            onClick={() => {
                                setShowPlaceType((prev) => !prev);
                                setShowPrice(false);
                                setShowFilters(false);
                                setShowSort(false);
                            }}
                        >
                            <span className="filter-pill-text">{placeTypeLabel}</span>
                            <FaChevronDown className="filter-pill-icon" />
                        </button>

                        {showPlaceType && (
                            <div className="filter-popover filter-popover--place">
                                <div className="filter-popover-header">
                                    <span className="filter-popover-title">Type of place</span>
                                    <span className="filter-popover-subtitle">
                                        Choose what you’re looking for
                                    </span>
                                </div>

                                <div className="filter-place-options">
                                    {[
                                        { key: "any", label: "Any type" },
                                        { key: "entire", label: "Entire place" },
                                        { key: "private", label: "Private room" },
                                        { key: "shared", label: "Shared room" },
                                    ].map((opt) => (
                                        <button
                                            key={opt.key}
                                            type="button"
                                            className={`place-chip ${placeType === opt.key ? "place-chip--active" : ""
                                                }`}
                                            onClick={() => setPlaceType(opt.key)}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>

                                <div className="filter-popover-footer">
                                    <button
                                        type="button"
                                        className="filter-link-button"
                                        onClick={() => {
                                            setPlaceType("any");
                                            emitChange();
                                        }}
                                    >
                                        Clear
                                    </button>
                                    <button
                                        type="button"
                                        className="filter-primary-button"
                                        onClick={handleApply}
                                    >
                                        Apply
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* RIGHT SIDE: SORT + FILTERS */}
                <div className="filters-right">
                    {/* SORT BY */}
                    <div className="filter-pill-wrapper">
                        <button
                            type="button"
                            className={`filter-pill ${showSort ? "filter-pill--active" : ""}`}
                            onClick={() => {
                                setShowSort((prev) => !prev);
                                setShowPrice(false);
                                setShowPlaceType(false);
                                setShowFilters(false);
                            }}
                        >
                            <span className="filter-pill-text">{sortPillLabel}</span>
                            <FaChevronDown className="filter-pill-icon" />
                        </button>

                        {showSort && (
                            <div className="filter-popover filter-popover--sort">
                                <div className="filter-popover-header">
                                    <span className="filter-popover-title">Sort by</span>
                                    <span className="filter-popover-subtitle">
                                        Choose how results are ordered
                                    </span>
                                </div>

                                <div className="filter-place-options">
                                    {SORT_OPTIONS.map((opt) => (
                                        <button
                                            key={opt.key}
                                            type="button"
                                            className={`place-chip ${sortBy === opt.key ? "place-chip--active" : ""
                                                }`}
                                            onClick={() => setSortBy(opt.key)}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>

                                <div className="filter-popover-footer">
                                    <button
                                        type="button"
                                        className="filter-link-button"
                                        onClick={() => {
                                            setSortBy("recommended");
                                            emitChange();
                                        }}
                                    >
                                        Clear
                                    </button>
                                    <button
                                        type="button"
                                        className="filter-primary-button"
                                        onClick={handleApply}
                                    >
                                        Apply
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* MORE FILTERS */}
                    <div className="filter-pill-wrapper">
                        <button
                            type="button"
                            className={`filter-pill filters-pill-filters ${showFilters ? "filter-pill--active" : ""
                                }`}
                            onClick={() => {
                                setShowFilters((prev) => !prev);
                                setShowPrice(false);
                                setShowPlaceType(false);
                                setShowSort(false);
                            }}
                        >
                            <FaSlidersH className="filter-pill-icon" />
                            <span className="filter-pill-text">Filters</span>
                        </button>

                        {showFilters && (
                            <div className="filter-popover filter-popover--filters">
                                <div className="filter-popover-header">
                                    <span className="filter-popover-title">More filters</span>
                                    <span className="filter-popover-subtitle">
                                        Refine your search
                                    </span>
                                </div>

                                <div className="filter-counter-group">
                                    <FilterCounter
                                        label="Beds"
                                        value={beds}
                                        setValue={setBeds}
                                    />
                                    <FilterCounter
                                        label="Bedrooms"
                                        value={bedrooms}
                                        setValue={setBedrooms}
                                    />
                                    <FilterCounter
                                        label="Bathrooms"
                                        value={bathrooms}
                                        setValue={setBathrooms}
                                    />
                                </div>

                                <div className="filter-popover-footer">
                                    <button
                                        type="button"
                                        className="filter-link-button"
                                        onClick={() => {
                                            setBeds(1);
                                            setBedrooms(1);
                                            setBathrooms(1);
                                            emitChange();
                                        }}
                                    >
                                        Clear
                                    </button>
                                    <button
                                        type="button"
                                        className="filter-primary-button"
                                        onClick={handleApply}
                                    >
                                        Show stays
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

function FilterCounter({ label, value, setValue }) {
    return (
        <div className="filter-counter-row">
            <div className="filter-counter-text">
                <span className="filter-counter-label">{label}</span>
            </div>
            <div className="filter-counter-controls">
                <button
                    type="button"
                    onClick={() => setValue((v) => Math.max(0, v - 1))}
                >
                    −
                </button>
                <span>{value}</span>
                <button
                    type="button"
                    onClick={() => setValue((v) => v + 1)}
                >
                    +
                </button>
            </div>
        </div>
    );
}
