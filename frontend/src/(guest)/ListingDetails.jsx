import { useParams, useLocation } from "react-router-dom";
import { useEffect } from "react";
import ListingDetail from "../components/ListingDetails/ListingDetail";

export default function ListingDetails() {
  const { id } = useParams();
  const location = useLocation();

  const { checkIn, checkOut, guests } = location.state || {};

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="body-container">
      <main className="listing-details-wrapper">
        <ListingDetail
          id={id}
          initialCheckin={checkIn}
          initialCheckout={checkOut}
          initialGuests={guests}
        />
      </main>
    </div>
  );
}
