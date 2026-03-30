import React, { useEffect, useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const PersonalInfoForm = ({ values, errors = {}, onChange }) => {
  const [dialCodes, setDialCodes] = useState([]);
  const [isCodeOpen, setIsCodeOpen] = useState(false);

  const handleChange = (field) => (e) => {
    onChange(field, e.target.value);
  };

  useEffect(() => {
    const fetchDialCodes = async () => {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,idd"
        );
        const data = await res.json();

        const options = data
          .filter((c) => c.idd && c.idd.root)
          .flatMap((c) => {
            const root = c.idd.root;
            const suffixes =
              c.idd.suffixes && c.idd.suffixes.length ? c.idd.suffixes : [""];
            return suffixes.map((suf) => {
              const code = `${root}${suf}`;
              return {
                code,
                label: `${c.name.common}`,
              };
            });
          })
          .sort((a, b) => a.label.localeCompare(b.label));
        if (options.length > 0) {
          setDialCodes(options);
        }
      } catch (err) {
        console.error("Failed to fetch country dial codes:", err);
      }
    };

    fetchDialCodes();
  }, []);

  return (
    <section className="personal-form">
      <div className="personal-form__row">
        <div className="personal-form__field">
          <label className="payment-label">First name</label>
          <input
            type="text"
            placeholder="Enter your first name"
            className={`payment-input ${
              errors.firstName ? "payment-input--error" : ""
            }`}
            value={values.firstName}
            onChange={handleChange("firstName")}
          />
          {errors.firstName && (
            <p className="payment-error-text">{errors.firstName}</p>
          )}
        </div>

        <div className="personal-form__field">
          <label className="payment-label">Last name</label>
          <input
            type="text"
            placeholder="Enter your last name"
            className={`payment-input ${
              errors.lastName ? "payment-input--error" : ""
            }`}
            value={values.lastName}
            onChange={handleChange("lastName")}
          />
          {errors.lastName && (
            <p className="payment-error-text">{errors.lastName}</p>
          )}
        </div>
      </div>

      <div className="personal-form__row">
        <div className="personal-form__field">
          <label className="payment-label">Email address</label>
          <input
            type="email"
            placeholder="Enter your email address"
            className={`payment-input ${
              errors.email ? "payment-input--error" : ""
            }`}
            value={values.email}
            onChange={handleChange("email")}
          />
          {errors.email && (
            <p className="payment-error-text">{errors.email}</p>
          )}
        </div>

        <div className="personal-form__field">
          <label className="payment-label">Phone number</label>

          <div className="phone-input">
            <div
              className={`phone-input__code ${
                isCodeOpen ? "phone-input__code--open" : ""
              } ${errors.phoneCode ? "payment-input--error" : ""}`}
              onClick={() => setIsCodeOpen((prev) => !prev)}
            >
              <span className="phone-input__selected">
                {values.phoneCode || "+Code"}
              </span>
              <FaChevronDown className="phone-input__chevron" />

              {isCodeOpen && (
                <div className="phone-input__menu">
                  {dialCodes.map((opt) => (
                    <button
                      type="button"
                      key={`${opt.code}-${opt.label}`}
                      className="phone-input__option"
                      onClick={() => {
                        onChange("phoneCode", opt.code);
                        setIsCodeOpen(false);
                      }}
                    >
                      <span className="phone-input__option-code">
                        {opt.code}
                      </span>
                      <span className="phone-input__option-label">
                        {opt.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <input
              type="tel"
              placeholder="Phone number"
              className={`phone-input__field ${
                errors.phoneNumber ? "payment-input--error" : ""
              }`}
              value={values.phoneNumber}
              onChange={handleChange("phoneNumber")}
            />
          </div>

          {errors.phoneNumber && (
            <p className="payment-error-text">{errors.phoneNumber}</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default PersonalInfoForm;
