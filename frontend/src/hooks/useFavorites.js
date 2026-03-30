// src/hooks/useFavorites.js
import { useState, useEffect } from "react";

export default function useFavorites(API_BASE) {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load favorites on mount
  useEffect(() => {
    async function fetchFavorites() {
      try {
        const res = await fetch(`${API_BASE}/api/favorites`, {
          credentials: "include",
        });

        if (res.ok) {
          const data = await res.json();
          setFavorites(data || []);
        }
      } catch (err) {
        console.error("Failed to load favorites:", err);
      }

      setLoading(false);
    }

    fetchFavorites();
  }, [API_BASE]);

  // Add favorite
  async function addFavorite(listing_id) {
    try {
      const res = await fetch(`${API_BASE}/api/favorites`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ listing_id }),
      });

      if (res.ok) {
        setFavorites((prev) => [...prev, { listing_id }]);
      }
    } catch (err) {
      console.error("Error adding favorite:", err);
    }
  }

  // Remove favorite
  async function removeFavorite(listing_id) {
    try {
      const res = await fetch(`${API_BASE}/api/favorites`, {
        method: "DELETE",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ listing_id }),
      });

      if (res.ok) {
        setFavorites((prev) =>
          prev.filter((fav) => fav.listing_id !== listing_id)
        );
      }
    } catch (err) {
      console.error("Error removing favorite:", err);
    }
  }

  // Check if a listing is favorite
  function isFavourite(listing_id) {
    return favorites.some((f) => f.listing_id === listing_id);
  }

  return {
    favorites,
    loading,
    addFavorite,
    removeFavorite,
    isFavourite,
  };
}
