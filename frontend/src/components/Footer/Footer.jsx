import { Link } from "react-router-dom";
import { FiMessageCircle } from "react-icons/fi";
import applepay from "../../assets/icons/applepay.png";
import mastercard from "../../assets/icons/mastercard.png";
import visa from "../../assets/icons/visa.png";
import "./Footer.css";

export default function Footer() {
  const handleContactSupport = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("bnbnet:contactSupport"));
    }
  };


  return (
    <footer className="app-footer-section">
      <div className="app-footer-inner">
        <div className="app-footer-col">
          <h4 className="app-footer-heading">Support</h4>
          <Link className="app-footer-link" to="/support#help-center">
            Help Center
          </Link>
          <Link className="app-footer-link" to="/support#safety">
            Safety information
          </Link>


        </div>

        <div className="app-footer-col">
          <h4 className="app-footer-heading">Hosting</h4>
          <Link className="app-footer-link" to="/support#hosting">
            About Hosting
          </Link>
          <Link className="app-footer-link" to="/support#become-a-host">
            Become a Host
          </Link>
        </div>

        <div className="app-footer-col">
          <h4 className="app-footer-heading">The Team</h4>
          <span className="app-footer-link as-text">Cam</span>
          <span className="app-footer-link as-text">Sami</span>
          <span className="app-footer-link as-text">Namit</span>
          <span className="app-footer-link as-text">Gabe</span>
          <span className="app-footer-link as-text">Ayaan</span>
        </div>

        <div className="app-footer-col">
          <h4 className="app-footer-heading">About</h4>
          <Link className="app-footer-link" to="/support#about">
            About us
          </Link>

          <div className="app-footer-payments">
            <h4 className="app-footer-heading">Payment Methods</h4>
            <div className="payment-row">
              <div className="pay-chip">
                <img src={applepay} alt="Apple Pay" className="pay-img" />
              </div>
              <div className="pay-chip">
                <img src={mastercard} alt="Mastercard" className="pay-img" />
              </div>
              <div className="pay-chip">
                <img src={visa} alt="Visa" className="pay-img" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="app-footer-bottom">
        <p>Made for SENG 513 2025</p>
      </div>
    </footer>
  );
}
