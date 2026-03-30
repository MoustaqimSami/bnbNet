import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
const PaymentResultModal = ({
  open,
  status,
  title,
  message,
  onPrimary,
}) => {
  if (!open) return null;

  const isSuccess = status === "success";

  return (
    <div className="payment-modal-overlay">
      <div className="payment-modal payment-modal--large">
        <div
          className={`payment-modal__icon ${
            isSuccess
              ? "payment-modal__icon--success"
              : "payment-modal__icon--error"
          }`}
        >
          {isSuccess ? <FaCheckCircle /> : <FaTimesCircle />}
        </div>

        <h3 className="payment-modal__title">{title}</h3>
        <p className="payment-modal__message">{message}</p>

        <button
          type="button"
          className="payment-modal__button"
          onClick={onPrimary}
        >
          {isSuccess ? "Head to MyBookings" : "Try again"}
        </button>
      </div>
    </div>
  );
};

export default PaymentResultModal;
