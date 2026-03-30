import { useNavigate } from "react-router-dom";
import "./ProfileMenu.css";

export default function ProfileMenu({
  onProfileSettings,
  onMyProperties,
  onLogout,
  showExtra = false,
}) {
  const navigate = useNavigate();

  const onBookings = () => {
    navigate("/mybookings");
  };

  const onContactSupport = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("bnbnet:contactSupport"));
    }
  };

  const onAboutUs = () => {
    navigate("/support");
  };

  return (
    <div className="menu-dropdown">
      <div className="menu-arrow" />

      <div className="menu-card">
        <button
          type="button"
          className="menu-item menu-item-header"
          onClick={onProfileSettings}
        >
          Profile Settings
        </button>

        <div className="menu-divider" />

        <button
          type="button"
          className="menu-item menu-item-primary"
          onClick={onMyProperties}
        >
          My Properties
        </button>

        <div className="menu-divider" />

        <button
          type="button"
          className="menu-item menu-item-primary"
          onClick={onBookings}
        >
          My Bookings
        </button>

        {showExtra && (
          <>
            <div className="menu-divider" />

            <button
              type="button"
              className="menu-item menu-item-primary"
              onClick={onContactSupport}
            >
              Contact Support
            </button>

            <div className="menu-divider" />

            <button
              type="button"
              className="menu-item menu-item-primary"
              onClick={onAboutUs}
            >
              About Us
            </button>
          </>
        )}

        <div className="menu-divider" />

        <button
          type="button"
          className="menu-item menu-item-danger"
          onClick={onLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
