import React from "react";

const PriceBreakdown = ({ pricing }) => {
  const {
    nightlyPrice,
    nights,
    basePrice,
    discount,
    taxes,
    otherFees,
    total,
    currency,
  } = pricing;

  const format = (v) => `${currency}${v.toFixed(2)}`;

  return (
    <div className="price-breakdown">
      <div className="price-breakdown__row">
        <span>
          {currency}
          {nightlyPrice} × {nights} night{nights > 1 ? "s" : ""}
        </span>
        <span>{format(basePrice)}</span>
      </div>

      <div className="price-breakdown__row price-breakdown__row--discount">
        <span>Discount</span>
        <span>- {format(discount)}</span>
      </div>

      <div className="price-breakdown__row">
        <span>Taxes</span>
        <span>{format(taxes)}</span>
      </div>

      <div className="price-breakdown__row">
        <span>Other fees</span>
        <span>{format(otherFees)}</span>
      </div>

      <div className="price-breakdown__divider" />

      <div className="price-breakdown__row price-breakdown__row--total">
        <span>Total</span>
        <span>{format(total)}</span>
      </div>
    </div>
  );
};

export default PriceBreakdown;
