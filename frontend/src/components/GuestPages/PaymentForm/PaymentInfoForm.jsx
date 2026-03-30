import ApplePayLogo from "../../../assets/icons/applepay.png";
import VisaLogo from "../../../assets/icons/visa.png";
import MasterCardLogo from "../../../assets/icons/mastercard.png";

const PaymentInfoForm = ({ values, errors = {}, onChange }) => {
  const handleChangeRaw = (field) => (e) => {
    onChange(field, e.target.value);
  };

  // Format card number
  const handleCardNumberChange = (e) => {
    const raw = e.target.value || "";
    const digitsOnly = raw.replace(/\D/g, "").slice(0, 16);
    const groups = digitsOnly.match(/.{1,4}/g) || [];
    const formatted = groups.join(" ");
    onChange("cardNumber", formatted);
  };

  // Format expiry as "MM/YY"
  const handleExpiryChange = (e) => {
    const raw = e.target.value || "";
    const digitsOnly = raw.replace(/\D/g, "").slice(0, 4);
    let formatted = digitsOnly;

    if (digitsOnly.length >= 3) {
      formatted = digitsOnly.slice(0, 2) + "/" + digitsOnly.slice(2);
    }

    onChange("expiry", formatted);
  };

  // CVV
  const handleCvvChange = (e) => {
    const raw = e.target.value || "";
    const digitsOnly = raw.replace(/\D/g, "").slice(0, 4);
    onChange("cvv", digitsOnly);
  };

  return (
    <section className="payment-info">
      <div className="payment-info__header">
        <div>
          <h3 className="payment-info__title">Payment info</h3>
          <p className="payment-info__subtitle">
            Please enter the information of the card you want to use.
          </p>
        </div>

        <div className="payment-logos">
          <img
            src={ApplePayLogo}
            alt="Apple Pay"
            className="payment-logo payment-logo--apple"
          />
          <img src={MasterCardLogo} alt="Mastercard" className="payment-logo" />
          <img src={VisaLogo} alt="Visa" className="payment-logo" />
        </div>
      </div>

      <div className="payment-info__fields">
        {/* Card number */}
        <div className="payment-info__row">
          <div className="personal-form__field">
            <label className="payment-label">Bank card no.</label>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="cc-number"
              placeholder="0000 0000 0000 0000"
              className={`payment-input ${
                errors.cardNumber ? "payment-input--error" : ""
              }`}
              value={values.cardNumber}
              onChange={handleCardNumberChange}
            />
            {errors.cardNumber && (
              <p className="payment-error-text">{errors.cardNumber}</p>
            )}
          </div>
        </div>

        {/* Cardholder */}
        <div className="payment-info__row">
          <div className="personal-form__field">
            <label className="payment-label">Cardholder name</label>
            <input
              type="text"
              autoComplete="cc-name"
              placeholder="Name on card"
              className={`payment-input payment-input--uppercase ${
                errors.cardNumber ? "payment-input--error" : ""
              }`}
              value={values.cardholderName}
              onChange={handleChangeRaw("cardholderName")}
            />
            {errors.cardholderName && (
              <p className="payment-error-text">{errors.cardholderName}</p>
            )}
          </div>
        </div>

        {/* Expiry + CVV */}
        <div className="payment-info__row">
          <div className="personal-form__field">
            <label className="payment-label">Expiration date</label>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="cc-exp"
              placeholder="MM/YY"
              className={`payment-input ${
                errors.expiry ? "payment-input--error" : ""
              }`}
              value={values.expiry}
              onChange={handleExpiryChange}
            />
            {errors.expiry && (
              <p className="payment-error-text">{errors.expiry}</p>
            )}
          </div>

          <div className="personal-form__field">
            <label className="payment-label">CVV / CVC</label>
            <div
              className={`payment-input payment-input--inline ${
                errors.cvv ? "payment-input--error" : ""
              }`}
            >
              <input
                type="password"
                inputMode="numeric"
                autoComplete="cc-csc"
                placeholder="CVV"
                maxLength={4}
                className="payment-input-inline"
                value={values.cvv}
                onChange={handleCvvChange}
              />
              <div className="payment-input__hint">?</div>
            </div>
            {errors.cvv && <p className="payment-error-text">{errors.cvv}</p>}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentInfoForm;
