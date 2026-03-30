import { useState, useEffect } from "react";

export default function useListings(API_BASE) {
  const [alllistings, setAllListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchListings() {
      try {
        const res = await fetch(`${API_BASE}/api/listings`);
        const data = await res.json();

        if (!res.ok) {
          setError(data.error || "Failed to load listings");
        } else {
          const cleaned = data.map((l) => ({
            ...l,
            avg_rating: Number(l.avg_rating) || 0,
            total_reviews: Number(l.total_reviews) || 0,
            amenities: Array.isArray(l.amenities) ? l.amenities : [],
            images: Array.isArray(l.images) ? l.images : [],
          }));

          setAllListings(cleaned);
        }
      } catch (err) {
        setError("Network error: " + err.message);
      }
      setLoading(false);
    }

    fetchListings();
  }, [API_BASE]);

  return { alllistings, loading, error };
}
