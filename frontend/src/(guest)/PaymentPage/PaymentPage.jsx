// PaymentPage.jsx
// High-level responsibilities:
// - Receives a booking object from navigation state (MyBookings → PaymentPage)
// - Derives a "payment session" (listing, dates, guests, nightly price)
// - Manages local form state (guest details + card details)
// - Validates fields and surfaces inline errors
// - Shows a modal on "successful" submission
//
// NOTE for Gabe (backend):
// This file is currently frontend-only. It does NOT call the backend yet.
// The handleSubmit() function is where you'll:
//   1) Create a Booking / Payment on the backend
//   2) Generate a receipt PDF (backend or reuse the shape from ReceiptPdfGenerator)
//   3) Send a confirmation email
// and then set modalState to success or error based on the response.

import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import PaymentForm from "../../components/GuestPages/PaymentForm/PaymentForm";
import BookingSummary from "../../components/GuestPages/PaymentForm/BookingSummary";
import PaymentResultModal from "../../components/GuestPages/PaymentForm/PaymentResultModal";

import { generateBookingReceiptPdf } from "../../utils/ReceiptPdfGenerator";
import { loadImageToDataUrl } from "../../utils/loadImageToDataUrl";

import "./PaymentPage.css";
import "../Home/home.css";

export default function PaymentPage({ paymentSession }) {
  const location = useLocation();
  const navigate = useNavigate();
  const routeSession = location.state?.paymentSession;

  // Booking object passed from MyBookings → navigate("/payment", { state: { booking } })
  const { state } = useLocation();
  const booking = state?.booking;

  // Derived listing information from booking (only frontend shaping)
  const selectedListing = {
    id: booking.listingId || booking.listing_id,
    title: booking.title,
    city: booking.city,
    propertyType: booking.propertyType,
    beds: booking.beds,
    baths: booking.baths,
    guest_capacity: booking.guest_capacity,
    imageUrl: `${booking.images[0]}`,
  };

  // Default session values based on the booking
  const defaultCheckIn = booking.checkIn.toISOString().substring(0, 10);
  const defaultCheckOut = booking.checkOut.toISOString().substring(0, 10);
  const defaultGuests = booking.guestCount;
  const defaultNightlyPrice = booking.pricePerNight;

  // -------------------------
  // Payment session derivation
  // -------------------------
  // NOTE for Gabe:
  // This memoised object is what we consider the “source of truth” for the payment.
  // If you need these values in the backend, you’ll receive them from the frontend
  // when we wire up the actual API call (see handleSubmit).
  const session = useMemo(() => {
    const raw = paymentSession ||
      routeSession || {
        id: `psess_${Math.random().toString(36).slice(2, 10)}`,
        listing: selectedListing,
        checkIn: defaultCheckIn,
        checkOut: defaultCheckOut,
        guests: defaultGuests,
        nightlyPrice: defaultNightlyPrice,
      };

    const listing = raw.listing || selectedListing;
    const checkIn =
      raw.checkIn instanceof Date ? raw.checkIn : new Date(raw.checkIn);
    const checkOut =
      raw.checkOut instanceof Date ? raw.checkOut : new Date(raw.checkOut);
    const guests = raw.guests ?? listing.guest_capacity ?? defaultGuests;
    const nightlyPrice = raw.nightlyPrice ?? defaultNightlyPrice;

    return {
      id: raw.id || `psess_${Math.random().toString(36).slice(2, 10)}`,
      listing,
      checkIn,
      checkOut,
      guests,
      nightlyPrice,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentSession, routeSession]);

  const {
    id: sessionId,
    listing,
    checkIn,
    checkOut,
    guests,
    nightlyPrice,
  } = session;

  // -------------------------
  // Pricing computation
  // -------------------------
  // NOTE for Gabe:
  // These values will be important for the backend charge + receipt.
  // If you replicate this calculation on the backend, keep the formula in sync.
  const pricing = useMemo(() => {
    const msPerNight = 1000 * 60 * 60 * 24;
    const nights = Math.max(
      1,
      Math.round((checkOut.getTime() - checkIn.getTime()) / msPerNight)
    );

    const basePrice = nightlyPrice * nights;
    const discount = 28;
    const taxes = 29;
    const otherFees = 25;
    const total = basePrice - discount + taxes + otherFees;

    return {
      nightlyPrice,
      nights,
      basePrice,
      discount,
      taxes,
      otherFees,
      total,
      currency: "$",
    };
  }, [checkIn, checkOut, nightlyPrice]);

  // -------------------------
  // FORM + ERROR + MODAL STATE
  // -------------------------

  // Guest details form state
  const [personalInfo, setPersonalInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneCode: "+1",
    phoneNumber: "",
  });

  // Card details form state
  const [cardInfo, setCardInfo] = useState({
    cardNumber: "",
    cardholderName: "",
    expiry: "",
    cvv: "",
  });

  // Field-level validation errors (displayed under each input)
  const [personalErrors, setPersonalErrors] = useState({});
  const [cardErrors, setCardErrors] = useState({});

  // Submission/loading state (used by button + spinner)
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Modal state for booking result
  const [modalState, setModalState] = useState({
    open: false,
    status: null, // "success" | "error"
    title: "",
    message: "",
  });

  const handlePersonalChange = (field, value) => {
    setPersonalInfo((prev) => ({ ...prev, [field]: value }));
    // Clear error for this specific field as the user corrects it
    setPersonalErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleCardChange = (field, value) => {
    setCardInfo((prev) => ({ ...prev, [field]: value }));
    // Clear error for this specific field as the user corrects it
    setCardErrors((prev) => ({ ...prev, [field]: "" }));
  };

  // Original MM/YY → Date parsing logic
  function parseDate(str) {
    const [mm, yy] = str.split("/");

    const month = parseInt(mm, 10) - 1;
    const year = 2000 + parseInt(yy, 10);

    return new Date(year, month, 1);
  }

  // -------------------------
  // SUBMIT HANDLER
  // -------------------------
  // NOTE for Gabe:
  // - Step 1: frontend validation (fills personalErrors/cardErrors)
  // - Step 2: if valid, this is where you'll integrate the backend:
  //     - POST to /bookings/confirm (for example)
  //     - Backend:
  //         * validates + creates booking
  //         * charges card (or delegates to payment provider)
  //         * generates receipt PDF
  //         * emails customer
  //     - Then return a response with:
  //         * HTTP status (200 vs 4xx/5xx)
  //         * optional body: { bookingId, receiptUrl, emailSent: true, ... }
  //
  //   Based on that response, we set modalState.status:
  //     - "success" → show green check + "Booking confirmed, email sent"
  //     - "error"   → show red cross + error message from backend if available
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newPersonalErrors = {};
    const newCardErrors = {};

    // -------------------------
    // FRONTEND VALIDATION
    // -------------------------

    // Guest details validation
    if (!personalInfo.firstName.trim()) {
      newPersonalErrors.firstName = "First name is required.";
    }

    if (!personalInfo.lastName.trim()) {
      newPersonalErrors.lastName = "Last name is required.";
    }

    if (!personalInfo.email.trim()) {
      newPersonalErrors.email = "Email is required.";
    } else if (!personalInfo.email.includes("@")) {
      newPersonalErrors.email = "Please enter a valid email address.";
    }

    const cleanPhone = personalInfo.phoneNumber.replaceAll(" ", "");

    if (!personalInfo.phoneCode) {
      newPersonalErrors.phoneCode = "Country code is required.";
    }

    if (!cleanPhone) {
      newPersonalErrors.phoneNumber = "Phone number is required.";
    } else if (cleanPhone.length < 10) {
      newPersonalErrors.phoneNumber =
        "Please enter a valid phone number (at least 10 digits).";
    }

    // Card details validation
    const cleanCard = cardInfo.cardNumber.replaceAll(" ", "");

    if (!cleanCard) {
      newCardErrors.cardNumber = "Card number is required.";
    } else if (cleanCard.length !== 16) {
      newCardErrors.cardNumber = "Card number must be 16 digits.";
    }

    if (!cardInfo.cardholderName.trim()) {
      newCardErrors.cardholderName = "Name on card is required.";
    }

    const expiryDate =
      cardInfo.expiry.trim() !== "" ? parseDate(cardInfo.expiry) : null;
    const now = new Date();

    if (!cardInfo.expiry.trim()) {
      newCardErrors.expiry = "Expiry date is required.";
    } else if (!expiryDate || expiryDate < now) {
      newCardErrors.expiry = "Please enter a valid future expiry (MM/YY).";
    }

    if (!cardInfo.cvv.trim()) {
      newCardErrors.cvv = "CVV is required.";
    }

    // Push validation messages into state so UI can render them
    setPersonalErrors(newPersonalErrors);
    setCardErrors(newCardErrors);

    // If any error exists, stop here – we do NOT talk to the backend yet.
    if (
      Object.keys(newPersonalErrors).length > 0 ||
      Object.keys(newCardErrors).length > 0
    ) {
      return;
    }

    // -------------------------
    // BACKEND INTEGRATION HOOK
    // -------------------------
    setIsSubmitting(true);

    // NEW:
    // For now, generate a client-side PDF receipt immediately on "success".
    // NOTE for Gabe:
    // Once backend is wired:
    //   - call generateBookingReceiptPdf() only AFTER the backend confirms
    //     the booking & payment (so the receipt reflects real status).

    const heroSrc = booking.images?.[0] || null;
    const heroDataUrl = await loadImageToDataUrl(heroSrc);

    generateBookingReceiptPdf({
      sessionId,
      personalInfo,
      listing,
      pricing,
      checkIn,
      checkOut,
      guests,
      listingImageDataUrl: heroDataUrl,
    });

    // TODO (Gabe): replace this mock modal with real status based on API response.
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE}/api/bookings/confirm`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            listing_id: listing.listing_id || listing.id,
            guests,
            check_in: checkIn.toISOString().slice(0, 19).replace("T", " "),
            check_out: checkOut.toISOString().slice(0, 19).replace("T", " "),
            price: pricing.total,
          }),
        }
      );

      if (!res.ok) {
        throw new Error("Booking creation failed");
      }

      // Show success modal
      setModalState({
        open: true,
        status: "success",
        title: "Booking confirmed",
        message: "Your booking has been added to MyBookings.",
      });
    } catch (err) {
      console.error(err);

      setModalState({
        open: true,
        status: "error",
        title: "Payment failed",
        message: "Something went wrong while confirming your booking.",
      });
    }

    setIsSubmitting(false);
  };

  return (
    <div className="body-container">
      <main className="home-container payment-page-shell">
        <section className="payment-page">
          <header className="payment-page__header">
            <div className="payment-page__titles">
              <h1 className="payment-heading">Confirm your stay</h1>
              <p className="payment-subtitle">
                Review your trip details and complete your secure payment.
              </p>
            </div>

            <div className="payment-session-chip">
              <span className="payment-session-chip__label">Session</span>
              <span className="payment-session-chip__value">{sessionId}</span>
            </div>
          </header>

          <div className="payment-page__inner">
            <div className="payment-column payment-column--form">
              <PaymentForm
                sessionId={sessionId}
                personalInfo={personalInfo}
                cardInfo={cardInfo}
                personalErrors={personalErrors}
                cardErrors={cardErrors}
                onPersonalChange={handlePersonalChange}
                onCardChange={handleCardChange}
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
              />
            </div>

            <div className="payment-column payment-column--summary">
              <BookingSummary
                sessionId={sessionId}
                listing={listing}
                pricing={pricing}
                checkIn={checkIn}
                checkOut={checkOut}
                guests={guests}
              />
            </div>
          </div>
        </section>

        {/* Success / Failure Modal */}
        <PaymentResultModal
          open={modalState.open}
          status={modalState.status}
          title={modalState.title}
          message={modalState.message}
          primaryLabel="Head to MyBookings"
          onPrimary={() => {
            if (modalState.status === "success") {
              navigate("/mybookings");
            } else {
              setModalState((prev) => ({ ...prev, open: false }));
            }
          }}
        />
      </main>
    </div>
  );
}
