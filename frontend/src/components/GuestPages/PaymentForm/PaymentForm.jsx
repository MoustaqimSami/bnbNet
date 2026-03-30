// PaymentForm.jsx
import React from "react";
import PersonalInfoForm from "./PersonalInfoForm";
import PaymentInfoForm from "./PaymentInfoForm";
import Spinner from "../../Spinner";

const PaymentForm = ({
  personalInfo,
  cardInfo,
  onPersonalChange,
  onCardChange,
  onSubmit,
  isSubmitting,
  personalErrors,
  cardErrors,
}) => {
  return (
    <section className="payment-card">
      <header className="payment-card__header">
        <h2 className="payment-card__title">Payment details</h2>
        <p className="payment-card__hint">
          We’ll use these details for your booking and receipt.
        </p>
      </header>

      <form className="payment-card__body" onSubmit={onSubmit}>
        {/* Guest details */}
        <div className="payment-card__section">
          <div className="payment-card__section-header">
            <span className="payment-card__section-pill">1</span>
            <h3 className="payment-card__section-title">Guest details</h3>
          </div>

          <PersonalInfoForm
            values={personalInfo}
            errors={personalErrors}
            onChange={onPersonalChange}
          />
        </div>

        {/* Payment method */}
        <div className="payment-card__section">
          <div className="payment-card__section-header">
            <span className="payment-card__section-pill">2</span>
            <h3 className="payment-card__section-title">Payment method</h3>
          </div>

          <PaymentInfoForm
            values={cardInfo}
            errors={cardErrors}
            onChange={onCardChange}
          />
        </div>

        <div className="payment-card__footer">
          <button
            type="submit"
            className="payment-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Spinner
                  size={18}
                  variant="onPrimary"
                  className="payment-submit__spinner"
                />
                <span>Processing...</span>
              </>
            ) : (
              <span>Complete payment</span>
            )}
          </button>
          <p className="payment-card__secure-text">
            By selecting <strong>Complete payment</strong>, you agree to the
            house rules and cancellation policy.
          </p>
        </div>
      </form>
    </section>
  );
};

export default PaymentForm;
