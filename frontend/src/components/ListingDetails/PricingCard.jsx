import React, { useState } from "react";
import CalendarModal from "../GuestPages/Calendar/Calendar";
import "./ListingDetails.css";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

const MS_PER_DAY = 1000 * 60 * 60 * 24;

const toDateOrNull = (value) => {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
};

const startOfDay = (d) => {
  const date = new Date(d);
  date.setHours(0, 0, 0, 0);
  return date;
};

export default function PricingCard({
  pricePerNight,
  maxGuests = 6,
  unavailableDates = [],
  discount = 0,
  checkInSelected,
  checkOutSelected,
  guestCountSelected,
  tax = 5,
  onBook,
}) {


  const navigate = useNavigate();

  const [guestCount, setGuestCount] = useState(guestCountSelected || 1);
  const [showCalendar, setShowCalendar] = useState(false);
  const [checkIn, setCheckIn] = useState(toDateOrNull(checkInSelected));
  const [checkOut, setCheckOut] = useState(toDateOrNull(checkOutSelected));


  const handleDatesChange = (start, end) => {
    setCheckIn(start);
    setCheckOut(end);
  };

  const handleBookClick = () => {
    onBook({
      pricePerNight,
      checkIn,
      checkOut,
      discount,
      tax,
      guestCount
    }
    )
  }


  const decreaseGuests = () => setGuestCount((prev) => Math.max(1, prev - 1));
  const increaseGuests = () =>
    setGuestCount((prev) => Math.min(maxGuests, prev + 1));

  const guestLabel = `${guestCount} ${guestCount === 1 ? "guest" : "guests"}`;

  // ---- pricing calculations ----
  let nights = 0;
  if (checkIn && checkOut) {
    const start = startOfDay(checkIn);
    const end = startOfDay(checkOut);
    const diffDays = (end - start) / MS_PER_DAY;
    nights = diffDays > 0 ? diffDays : 0;
  }

  const nightlyPrice = pricePerNight ?? 0;
  const subtotal = nights > 0 ? nightlyPrice * nights : 0;
  const discountAmount = discount || 0;
  const taxRate = tax || 0; // percent
  const taxAmount = subtotal > 0 ? (subtotal * taxRate) / 100 : 0;
  const total = subtotal - discountAmount + taxAmount;

  return (
    <aside className="pricing-card">
      <div className="pricing-header">
        <h3 className="pricing-price">${nightlyPrice} per night</h3>
      </div>

      <div className="pricing-inputs">
        {/* ROW TO OPEN CALENDAR */}
        <div
          className="pricing-row"
          onClick={() => setShowCalendar(true)}
          style={{ cursor: "pointer" }}
        >
          <div className="pricing-cell left">
            <label className="pricing-label">CHECK-IN</label>
            <div className="pricing-value">
              {checkIn ? checkIn.toLocaleDateString("en-US") : "Add date"}
            </div>
          </div>
          <div className="pricing-cell right">
            <label className="pricing-label">CHECKOUT</label>
            <div className="pricing-value">
              {checkOut ? checkOut.toLocaleDateString("en-US") : "Add date"}
            </div>
          </div>
        </div>

        {/* INLINE GUESTS CONTROLS */}
        <div className="pricing-guests">
          <label className="pricing-label">GUESTS</label>
          <div className="pricing-guests-content">
            <span className="pricing-value">{guestLabel}</span>
            <div className="guest-inline-controls">
              <button
                type="button"
                className="guest-circle-btn"
                onClick={decreaseGuests}
              >
                –
              </button>
              <span className="guest-count">{guestCount}</span>
              <button
                type="button"
                className="guest-circle-btn"
                onClick={increaseGuests}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Book button */}
      <button onClick={handleBookClick} className="pricing-book-button" disabled={nights == 0}>Book</button>

      {/* Breakdown */}
      <div className="pricing-breakdown">
        {nights > 0 ? (
          <>
            <div className="pricing-line">
              <span>
                ${nightlyPrice} x {nights} night{nights > 1 ? "s" : ""}
              </span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            {discountAmount > 0 && (
              <div className="pricing-line">
                <span>Discount</span>
                <span className="pricing-discount">
                  -${discountAmount.toFixed(2)}
                </span>
              </div>
            )}

            <div className="pricing-line">
              <span>Taxes ({taxRate}%)</span>
              <span>${taxAmount.toFixed(2)}</span>
            </div>
          </>
        ) : (
          <span className="pricing-hint">
            Select dates to see an exact price
          </span>
        )}
      </div>

      {nights > 0 && (
        <>
          <div className="pricing-divider" />

          <div className="pricing-total-row">
            <span className="pricing-total-label">Total</span>
            <span className="pricing-total-value">
              ${total.toFixed(2)}
            </span>
          </div>
        </>
      )}

      <CalendarModal
        isOpen={showCalendar}
        onClose={() => setShowCalendar(false)}
        checkIn={checkIn}
        checkOut={checkOut}
        onChangeDates={handleDatesChange}
        unavailableDates={unavailableDates.map((d) => toDateOrNull(d))}
      />
    </aside>
  );
}
