import React, { useEffect, useState } from "react";
import "./FutureGetaways.css";

const API_BASE = import.meta.env.VITE_API_BASE ;

export default function FutureGetaways({ onDestinationClick }) {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadFeatured() {
      try {
        const res = await fetch(`${API_BASE}/api/listings/featured-cities`);
        const data = await res.json();

        if (!res.ok) throw new Error(data.error || "Server error");

        setFeatured(data);
      } catch (err) {
        setError("Could not load destinations.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadFeatured();
  }, []);

  return (
    <section className="future-section">
      <div className="future-header">
        <h2 className="future-title">Future Getaways</h2>
        <p className="future-subtitle">
          Jump straight into some of our most-loved destinations.
        </p>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error-text">{error}</p>}

      <div className="future-grid">
        {!loading &&
          !error &&
          featured.map((item) => (
            <button
              key={item.city}
              className="future-card"
              onClick={() => onDestinationClick(item.city)}
            >
              <div className="future-image-wrap">
                <img
                  src={item.imageUrl}
                  alt={`${item.city}, ${item.country}`}
                  className="future-image"
                />
                <div className="future-image-overlay" />
              </div>

              <div className="future-text">
                <p className="future-city">{item.city}</p>
                <p className="future-country">{item.country}</p>
              </div>
            </button>
          ))}
      </div>
    </section>
  );
}