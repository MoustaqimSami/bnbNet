import { useNavigate } from "react-router-dom";
import { FiMapPin, FiUser, FiUsers, FiCalendar, FiPower } from "react-icons/fi";
import useAuth from "../hooks/useAuth"

import { TbMessageReport } from "react-icons/tb";

import "./AdminDashboard.css";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const API_BASE = import.meta.env.VITE_API_BASE;
  const { loading, user } = useAuth();

  if (loading) return <p>Loading...</p>;

  let adminName = null;

  if (user && user.role === "Admin") {
    adminName = user.username;
  }

  const handleLogout = async () => {
    try {
      await fetch(`${API_BASE}/api/admin/logout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
    } catch (e) {
      console.error("Logout failed", e);
    }
    navigate("/admin/login", { replace: true });
  };

  const options = [
    {
      key: "listings",
      title: "Listings",
      icon: <FiMapPin />,
      onClick: () => navigate("/admin/listings"),
    },
    {
      key: "guests",
      title: "Guests",
      icon: <FiUser />,
      onClick: () => navigate("/admin/users"),
    },
    {
      key: "hosts",
      title: "Hosts",
      icon: <FiUsers />,
      onClick: () => navigate("/admin/users"),
    },
    {
      key: "bookings",
      title: "Bookings",
      icon: <FiCalendar />,
      onClick: () => navigate("/admin/bookings"),
    },
    {
      key: "reports",
      title: "Reported issues",
      icon: <TbMessageReport />,
      onClick: () => navigate("/admin/reports"),
    },
    {
      key: "logout",
      title: "Logout",
      icon: <FiPower />,
      onClick: handleLogout,
    },
  ];

  return (
    <div className="admin-page">
      <main className="admin-main">
        <div className="admin-content">
          <section className="admin-welcome">
            <h1 className="admin-welcome-title">Hi, {adminName}</h1>
            <p className="admin-welcome-sub">How are you doing today?</p>
          </section>

          <section className="admin-grid">
            {options.map((opt) => (
              <button
                key={opt.key}
                type="button"
                className="admin-card"
                onClick={opt.onClick}
              >
                <div className="admin-card-icon">{opt.icon}</div>
                <h3 className="admin-card-title">{opt.title}</h3>
              </button>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}
