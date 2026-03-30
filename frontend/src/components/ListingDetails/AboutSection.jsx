// AboutSection.jsx
import React, { useState } from "react";
import "./ListingDetails.css";

import {
  FaWifi,
  FaCar,
  FaSwimmingPool,
  FaSnowflake,
  FaUtensils,
  FaTv,
  FaBath,
  FaCheck,
  FaWind,
  FaWheelchair,
  FaFireExtinguisher,
  FaFirstAid,
  FaBroom,
  FaSoap,
  FaLaptop,
  FaDumbbell,
  FaShower,
  FaFan,
  FaHotTub,
  FaDog,
  FaCat,
  FaKey,
  FaDoorOpen,
  FaParking,
  FaBus,
  FaTrain,
  FaLock,
  FaBicycle,
  FaTint,
  FaPlug,
  FaCouch,
  FaBed,
  FaBlender,
  FaCoffee,
  FaDesktop,
} from "react-icons/fa";

const AMENITY_ICON_MAP = {
  // ── Connectivity
  Wifi: FaWifi,
  "Free Wi-Fi": FaWifi,
  "High-speed Wi-Fi": FaWifi,

  // ── Parking & Transport
  Parking: FaParking,
  "Free parking": FaParking,
  "Free parking on premises": FaParking,
  "Free street parking": FaParking,
  "Paid parking on premises": FaParking,
  "Paid parking": FaParking,
  "Dedicated parking spot": FaParking,
  Bicycle: FaBicycle,
  "Bike storage": FaBicycle,
  "Public transport": FaBus,
  "Transit access": FaBus,
  "Close to public transport": FaBus,

  // ── Water / Outdoors / Views
  Pool: FaSwimmingPool,
  "Shared pool": FaSwimmingPool,
  "Private pool": FaSwimmingPool,
  "Beach access": FaTint,
  Waterfront: FaTint,
  "Lake access": FaTint,
  "River access": FaTint,
  "Mountain view": FaCouch,
  "City skyline view": FaCouch,

  // ── Climate & Comfort
  "Air conditioning": FaSnowflake,
  AC: FaSnowflake,
  Heating: FaFireExtinguisher,
  Fan: FaFan,
  "Ceiling fan": FaFan,
  "Extra pillows and blankets": FaBed,

  // ── Kitchen & Dining
  Kitchen: FaUtensils,
  Kitchenette: FaUtensils,
  Breakfast: FaUtensils,
  "Coffee maker": FaCoffee,
  "Coffee machine": FaCoffee,
  "Tea maker": FaCoffee,
  Blender: FaBlender,
  Oven: FaUtensils,
  Stove: FaUtensils,
  Microwave: FaUtensils,
  "Dishes and silverware": FaUtensils,

  // ── Bathroom & Laundry
  Shower: FaShower,
  "Private bathroom": FaShower,
  "Hair dryer": FaBath,
  Shampoo: FaSoap,
  Essentials: FaSoap,
  "Body soap": FaSoap,
  "Washer & Dryer": FaTint,
  Washer: FaTint,
  Dryer: FaTint,
  "Shared washer": FaTint,
  "Shared dryer": FaTint,

  // ── Sleeping & Furniture
  Bed: FaBed,
  "King bed": FaBed,
  "Queen bed": FaBed,
  "Single bed": FaBed,
  Sofa: FaCouch,
  "Sofa bed": FaCouch,

  // ── Workspace & Business
  Workspace: FaLaptop,
  "Dedicated workspace": FaDesktop,
  Desk: FaDesktop,
  "Desk space": FaDesktop,
  "Laptop friendly workspace": FaLaptop,

  // ── Wellness & Leisure
  Sauna: FaHotTub,
  Jacuzzi: FaHotTub,
  HotTub: FaHotTub,
  "Hot tub": FaHotTub,
  Gym: FaDumbbell,
  "Fitness centre": FaDumbbell,

  // ── Safety & Security
  "Fire extinguisher": FaFireExtinguisher,
  "First aid kit": FaFirstAid,
  "Smoke alarm": FaFireExtinguisher,
  "Carbon monoxide alarm": FaFireExtinguisher,
  Secure: FaLock,
  "Lock on bedroom door": FaLock,
  Keypad: FaKey,
  "Self check-in": FaDoorOpen,
  "Security cameras": FaLock,

  // ── Pets & Accessibility
  PetFriendly: FaDog,
  PetsAllowed: FaDog,
  DogFriendly: FaDog,
  CatFriendly: FaCat,
  "Service animals allowed": FaDog,
  "Step-free access": FaWheelchair,
  "Wheelchair accessible": FaWheelchair,
  Elevator: FaWheelchair,

  // ── Cleaning & Supplies
  Cleaning: FaBroom,
  "Cleaning available": FaBroom,
  "Daily cleaning": FaBroom,
  "Laundry service": FaTint,
  "Toiletries included": FaSoap,

  // ── Energy / Ventilation (optional extras)
  "Air purifier": FaWind,
  "Good ventilation": FaWind,

  // ── Long stays & misc
  "Long term stays allowed": FaBed,
  "EV Charger": FaPlug,
};

function getAmenityIcon(label) {
  if (!label) return FaCheck;

  if (AMENITY_ICON_MAP[label]) {
    return AMENITY_ICON_MAP[label];
  }

  const lower = label.toLowerCase();

  if (lower.includes("wifi")) return FaWifi;
  if (lower.includes("parking")) return FaParking;
  if (lower.includes("pool")) return FaSwimmingPool;
  if (lower.includes("air conditioning") || lower.includes("ac"))
    return FaSnowflake;
  if (lower.includes("kitchen")) return FaUtensils;
  if (lower.includes("breakfast")) return FaUtensils;
  if (lower.includes("tv")) return FaTv;
  if (lower.includes("hair dryer")) return FaBath;
  if (lower.includes("washer") || lower.includes("laundry")) return FaTint;
  if (lower.includes("dryer")) return FaTint;
  if (lower.includes("gym") || lower.includes("fitness")) return FaDumbbell;
  if (lower.includes("workspace") || lower.includes("desk")) return FaLaptop;
  if (
    lower.includes("hot tub") ||
    lower.includes("jacuzzi") ||
    lower.includes("sauna")
  )
    return FaHotTub;
  if (lower.includes("dog") || lower.includes("pet")) return FaDog;
  if (lower.includes("cat")) return FaCat;
  if (lower.includes("keypad") || lower.includes("self check"))
    return FaDoorOpen;
  if (lower.includes("ev charger")) return FaPlug;
  if (lower.includes("bike") || lower.includes("bicycle")) return FaBicycle;
  if (lower.includes("sofa") || lower.includes("couch")) return FaCouch;
  if (lower.includes("bed")) return FaBed;
  if (lower.includes("secure") || lower.includes("lock")) return FaLock;

  return FaCheck;
}

export default function AboutSection({ listing }) {
  const [showAll, setShowAll] = useState(false);

  const description =
    listing?.description ||
    "Information about the place, a general overview highlighting the main comforts and advantages it offers.";

  const amenities = listing?.amenities || [];

  const visibleAmenities = amenities.slice(0, 12);

  const amenitiesWithIndex = visibleAmenities.map((label, index) => ({
    label,
    index,
  }));

  const columns = [[], [], []];
  amenitiesWithIndex.forEach((item, index) => {
    const colIndex = index % 3;
    columns[colIndex].push(item);
  });

  return (
    <section className="about-section">
      {/* About the place */}
      <article className="about-text-block">
        <h2 className="section-heading">About the place</h2>
        <p className="about-paragraph">{description}</p>
      </article>

      {/* Amenities */}
      <section className="amenities-section">
        <h2 className="section-heading">Amenities</h2>

        <div className="amenities-grid">
          {columns.map((column, colIndex) => (
            <div key={colIndex} className="amenities-column">
              {column.map((item) => {
                const Icon = getAmenityIcon(item.label);
                return (
                  <div
                    key={item.index}
                    className={
                      "amenity-row" +
                      (item.index >= 5 ? " amenity-row--extra-phone" : "")
                    }
                  >
                    <Icon className="amenity-icon" />
                    <span className="amenity-label">{item.label}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <div className="amenities-show-all-wrapper">
          {amenities.length > 5 && (
            <button
              type="button"
              className="amenities-show-all"
              onClick={() => setShowAll(true)}
            >
              Show all amenities
            </button>
          )}
        </div>
      </section>

      {showAll && (
        <div
          className="amenities-modal-backdrop"
          onClick={() => setShowAll(false)}
        >
          <div className="amenities-modal" onClick={(e) => e.stopPropagation()}>
            <div className="amenities-modal-header">
              <h3>Amenities</h3>
              <button
                type="button"
                className="amenities-modal-close"
                onClick={() => setShowAll(false)}
              >
                ✕
              </button>
            </div>

            <div className="amenities-modal-grid">
              {amenities.map((label, index) => {
                const Icon = getAmenityIcon(label);
                return (
                  <div key={index} className="amenities-modal-item">
                    <Icon className="amenity-icon" />
                    <span className="amenity-label">{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
