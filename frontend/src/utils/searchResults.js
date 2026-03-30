export const PROPERTY_TYPE_LABEL = {
  Entire: "Entire home",
  Private: "Private room",
  Shared: "Shared room",
};

const startOfDay = (d) => {
  if (!d) return null;
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return null;
  date.setHours(0, 0, 0, 0);
  return date;
};

export function buildListingModels(alllistings = []) {
  if (!Array.isArray(alllistings)) return [];

  // For the listing card
  const buildMeta = (listing) => {
    const { guest_capacity, beds, baths, propertyType } = listing;

    const guestsSegment = `${guest_capacity} guests`;
    const bedsSegment = `${beds} bed${beds > 1 ? "s" : ""}`;
    const bathsSegment = `${baths} bath${baths > 1 ? "s" : ""}`;
    const typeLabel = PROPERTY_TYPE_LABEL[propertyType] ?? "Entire place";

    return `${guestsSegment} · ${typeLabel} · ${bedsSegment} · ${bathsSegment}`;
  };

  // For the listing card
  const buildAmenitiesText = (listing, maxToShow = 4) => {
    if (!Array.isArray(listing.amenities)) return "";
    return listing.amenities.slice(0, maxToShow).join(" · ");
  };

  // Map them to cards and pass them for search results
  return alllistings.map((listing) => {
    const typeLabel = PROPERTY_TYPE_LABEL[listing.propertyType] ?? "Entire place";
    return {
      ...listing,
      location: `${typeLabel} in ${listing.city}`,
      meta: buildMeta(listing),
      amenitiesText: buildAmenitiesText(listing),
      price: listing.price_per_night,
    };
  });
}

// Normalise whatever FilterBar sends
function normalizePlaceType(filterType) {
  if (!filterType || filterType === "any") return null;

  const t = String(filterType).toLowerCase();

  if (t.includes("entire")) return "Entire";
  if (t.includes("private")) return "Private";
  if (t.includes("shared")) return "Shared";

  // Fallback
  return t.charAt(0).toUpperCase() + t.slice(1);
}

// Check if [checkIn, checkOut) overlaps a single unavailable range
function rangesOverlap(checkInDate, checkOutDate, range) {
  if (!range) return false;

  const rawStart =
    range.start ||
    range.from ||
    range.checkIn ||
    range.check_in ||
    range.startDate ||
    range.start_date;

  const rawEnd =
    range.end ||
    range.to ||
    range.checkOut ||
    range.check_out ||
    range.endDate ||
    range.end_date;

  const start = startOfDay(rawStart);
  const end = startOfDay(rawEnd);

  if (!start || !end) return false;

  return checkInDate < end && checkOutDate > start;
}

// Filter listings that are available for the selected dates
function filterByAvailability(listings, checkIn, checkOut) {
  const checkInDate = startOfDay(checkIn);
  const checkOutDate = startOfDay(checkOut);

  // If dates are not set, don't filter anything out
  if (!checkInDate || !checkOutDate) return listings;

  return listings.filter((listing) => {
    const ranges =
      listing.unavailableRanges ||
      listing.unavailable_dates ||
      listing.bookings ||
      [];

    if (!Array.isArray(ranges) || ranges.length === 0) return true;

    const hasConflict = ranges.some((range) =>
      rangesOverlap(checkInDate, checkOutDate, range)
    );

    return !hasConflict;
  });
}

// Main shared search + filter + sort + date logic
export function filterAndSortListings(listings, rawFilters = {}, searchParams = {}) {
  let results = Array.isArray(listings) ? [...listings] : [];

  const {
    minPrice = null,
    maxPrice = null,
    placeType = "any",
    beds = null,
    bedrooms = null,
    bathrooms = null,
    sortBy = "recommended",
  } = rawFilters;

  // === Place type (fixed here) ===
  const normalizedType = normalizePlaceType(placeType);
  if (normalizedType) {
    results = results.filter(
      (item) => item.propertyType === normalizedType
    );
  }

  // === Numeric filters ===
  if (typeof minPrice === "number") {
    results = results.filter((item) => item.price_per_night >= minPrice);
  }

  if (typeof maxPrice === "number") {
    results = results.filter((item) => item.price_per_night <= maxPrice);
  }

  if (typeof beds === "number") {
    results = results.filter((item) => item.beds >= beds);
  }

  if (typeof bedrooms === "number") {
    results = results.filter((item) => item.bedrooms >= bedrooms);
  }

  if (typeof bathrooms === "number") {
    results = results.filter((item) => item.baths >= bathrooms);
  }

  // === Location text search ===
  const query = searchParams.location?.trim().toLowerCase();
  if (query) {
    results = results.filter((l) => {
      const city = l.city?.toLowerCase() || "";
      const title = l.title?.toLowerCase() || "";
      const loc = l.location?.toLowerCase() || "";
      return city.includes(query) || title.includes(query) || loc.includes(query);
    });
  }

  // === Guests ===
  if (searchParams.guests && searchParams.guests > 0) {
    const needed = Number(searchParams.guests);
    results = results.filter((l) => l.guest_capacity >= needed);
  }

  // === Availability (checkIn / checkOut) ===
  results = filterByAvailability(results, searchParams.checkIn, searchParams.checkOut);

  // === Sorting (shared with Admin + Guest) ===
  results.sort((a, b) => {
    if (sortBy === "recommended") {
      if (b.avg_rating !== a.avg_rating) return b.avg_rating - a.avg_rating;
      if (b.total_reviews !== a.total_reviews)
        return b.total_reviews - a.total_reviews;
      return a.price_per_night - b.price_per_night;
    }

    if (sortBy === "price_asc") {
      return a.price_per_night - b.price_per_night;
    }

    if (sortBy === "price_desc") {
      return b.price_per_night - a.price_per_night;
    }

    if (sortBy === "rating_desc") {
      if (b.avg_rating !== a.avg_rating) return b.avg_rating - a.avg_rating;
      return b.total_reviews - a.total_reviews;
    }

    if (sortBy === "reviews_desc") {
      if (b.total_reviews !== a.total_reviews)
        return b.total_reviews - a.total_reviews;
      return b.avg_rating - a.avg_rating;
    }

    return 0;
  });

  return results;
}
