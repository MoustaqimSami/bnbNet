// src/pages/SupportInfoPage.jsx
import React from "react";
import "./SupportInfoPage.css";

const SupportInfoPage = () => {
  return (
    <main className="support-page">
      <section className="support-hero">
        <h1 className="support-hero-title">Support & Info</h1>
        <p className="support-hero-subtitle">
          Everything you need to feel confident using bnbnet - whether you are
          booking your next stay or hosting your first guest.
        </p>
      </section>

      <div className="support-grid">
        <section id="help-center" className="support-section">
          <h2 className="support-section-title">Help Center</h2>
          <p className="support-section-text">
            Browse answers to common questions about bookings, cancellations,
            payments, and your account. We keep things simple and
            step&nbsp;by&nbsp;step, so you can solve most issues in just a few clicks.
          </p>
          <p className="support-section-text">
            If you still need a hand, in-app support will connect you with our
            team for quick help on active reservations.
          </p>
        </section>

        <section id="safety" className="support-section">
          <h2 className="support-section-title">Safety Information</h2>
          <p className="support-section-text">
            Your safety matters. Listings on bnbnet are reviewed for accuracy,
            and hosts agree to follow our community standards before they can
            accept bookings.
          </p>
          <p className="support-section-text">
            We encourage guests to always communicate and pay through bnbnet,
            review house rules before confirming, and contact us immediately
            if something doesn’t feel right.
          </p>
        </section>

        <section id="hosting" className="support-section">
          <h2 className="support-section-title">About Hosting</h2>
          <p className="support-section-text">
            Hosting on bnbnet is designed to be flexible. You choose when your
            place is available, set your nightly rate, and control which
            bookings you accept.
          </p>
          <p className="support-section-text">
            Our tools help you manage your calendar, message guests, and keep
            track of payouts, all from a single dashboard that works across
            desktop and mobile.
          </p>
        </section>

        <section id="become-a-host" className="support-section">
          <h2 className="support-section-title">Become a Host</h2>
          <p className="support-section-text">
            Getting started is simple: create a listing, add photos, set your
            availability, and publish. We guide you through every step with
            tips on pricing, policies, and guest expectations.
          </p>
          <p className="support-section-text">
            Once your listing is live, you can update details at any time and
            use our messaging system to stay in touch with guests before,
            during, and after their stay.
          </p>
        </section>

        <section id="about" className="support-section support-section-wide">
          <h2 className="support-section-title">About bnbnet</h2>
          <p className="support-section-text">
            bnbnet was built as a class project with a real-world goal: make
            booking stays feel fast, clear, and trustworthy. Every screen is
            designed to highlight what matters most - dates, price, and fit -
            without unnecessary clutter.
          </p>
          <p className="support-section-text">
            We focus on modern, accessible design so guests and hosts can move
            through the experience quickly, whether they are browsing on a
            large monitor or a laptop on the go.
          </p>

          <div className="support-payments-card">
            <h3 className="support-payments-title">Payments & Payouts</h3>
            <p className="support-section-text">
              bnbnet supports major payment methods like Apple&nbsp;Pay,
              Mastercard, and Visa. All payments are processed securely, and
              sensitive details are never shared directly with hosts.
            </p>
            <p className="support-section-text">
              Hosts receive payouts through trusted providers once a stay
              begins, making it easier to track income and manage upcoming
              reservations.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default SupportInfoPage;
