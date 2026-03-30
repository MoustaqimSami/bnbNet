import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import "./HostSection.css";
import { useNavigate } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE;

export default function HostSection({ hostId }) {
  const navigate = useNavigate();
  const [host, setHost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchHost() {
      try {
        const res = await fetch(`${API_BASE}/api/hosts/${hostId}`);
        const data = await res.json();
        if (!res.ok) setError(data.error || "Failed to fetch host");
        else setHost(data);
      } catch (err) {
        setError("Network error: " + err.message);
      }
      setLoading(false);
    }
    fetchHost();
  }, [hostId]);

  const handleContactHost = async () => {
    // -------------------------------
    // FIX: NEVER assign id = hostId !!
    // -------------------------------
    const threadData = {
      id: hostId, // placeholder until backend gives real conversationID
      name: `${host.first_name}`,
      avatar: host.avatar,
      hostId,
      messages: [],
    };

    try {
      const res = await fetch(`${API_BASE}/api/conversations/start`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: hostId }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Unable to start conversation");
        return;
      }

      // Dispatch event with REAL conversationID
      window.dispatchEvent(
        new CustomEvent("bnbnet:openConversation", {
          detail: {
            conversationID: data.conversationID,
            threadData: {
              ...threadData,
              id: data.conversationID, // FIXED: real ID from backend
            },
          },
        })
      );
    } catch (err) {
      console.error("Error contacting host:", err);
    }
  };

  if (loading) return <p>Loading host...</p>;
  if (error) return <p>{error}</p>;
  if (!host) return null;

  return (
    <section className="host-section">
      <h2 className="host-title">The Host</h2>
      <div className="host-row">
        <div className="host-info">
          <img onClick={() => {navigate(`/hostprofile/${hostId}`)}} src={host.avatar} alt="Host avatar" className="host-avatar" />
          <div className="host-info-text">
            <span className="host-name">{host.first_name} {host.last_name}</span>
            <span className="host-joined">
              Joined {new Date(host.created_at).toLocaleDateString()}
            </span>
          </div>
        </div>

        <div className="host-stats">
          <div className="host-rating">
            <FaStar className="host-star-icon" />
            <span>{Number(host.rating).toFixed(1)}</span>
          </div>

          <div className="host-divider"></div>
          <button className="host-reviews-link">
            {host.reviewCount} reviews
          </button>
        </div>
      </div>

      <div className="host-about-wrapper">
        <p className="host-about">{host.about_me}</p>
      </div>

      <div className="host-contact-wrapper">
        <button className="host-contact-btn" onClick={handleContactHost}>
          Contact Host
        </button>
      </div>
    </section>
  );
}
