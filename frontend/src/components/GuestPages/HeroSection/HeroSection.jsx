// src/components/HeroSection/HeroSection.jsx
import React from "react";
import "./HeroSection.css";

export default function HeroSection({ onShowMore }) {
  return (
    <section className="hero">
      <div className="hero-content">

        <h1 className="hero-title">
          Find your next
          <span className="hero-title-highlight"> comfy stay </span>
          in minutes.
        </h1>

        <p className="hero-description">
          Book cosy homes, cabins, and long term rentals for work or getaways.
          Flexible stays, clear pricing, and spaces that feel like yours.
        </p>

        <div className="hero-chip-row">
          <span className="hero-chip">Weekend getaways</span>
          <span className="hero-chip">Long term stays</span>
          <span className="hero-chip">Work trips</span>
        </div>

        <div className="hero-stats-row">
          <div className="hero-stat">
            <span className="hero-stat-number">500+</span>
            <span className="hero-stat-label">Verified stays</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat-number">4.8</span>
            <span className="hero-stat-label">Average rating</span>
          </div>
        </div>

        <button
          type="button"
          className="hero-button"
          onClick={onShowMore}
        >
          Show more stays
        </button>
      </div>

      <div className="hero-image-wrapper">
        <div className="hero-image-border">
          <img
            className="hero-image"
            src="https://media.istockphoto.com/id/536048545/photo/tropical-resort.jpg?s=612x612&w=0&k=20&c=TR9a_ToayikLVagrZlq8ebvZFRZx_WH25q9_9m884Jk="
            alt="Relaxing poolside stay"
          />
          <div className="hero-image-overlay" />
        </div>
      </div>
    </section>
  );
}
