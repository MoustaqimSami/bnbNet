import React from "react";
import PropertyDetails from "./PropertyDetails";
import PriceBreakdown from "./PriceBreakdown";

const BookingSummary = ({ listing, pricing, checkIn, checkOut, guests }) => {
  return (
    <aside className="booking-summary">
      <h2 className="booking-summary__title">Booking Summary</h2>

      <PropertyDetails
        listing={listing}
        checkIn={checkIn}
        checkOut={checkOut}
        guests={guests}
      />

      <PriceBreakdown pricing={pricing} />
    </aside>
  );
};

export default BookingSummary;
