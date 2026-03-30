import React, { useState } from "react";
import "../(auth)/signup.css";
import "../(auth)/login.css";

import hero from "../assets/adminHero.jpg";
import logo from "../assets/logo.png";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useNavigate, Link } from "react-router-dom";
import Spinner from "../components/Spinner";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [msg, setMsg] = useState("");
  const [status, setStatus] = useState("idle");
  const [formData, setFormData] = useState({ email: "", password: "" });

  const API_BASE = import.meta.env.VITE_API_BASE;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.id]: e.target.value });

  const handleLogin = async (e) => {
    e?.preventDefault();
    setStatus("loading");
    setMsg("");

    try {
      //BACKEND FIX THIS PLEASE
      const res = await fetch(`${API_BASE}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // for admin JWT cookie
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus("ok");
        // go to your admin area
        navigate("/admin/dashboard", { replace: true });
      } else {
        setStatus("err");
        setMsg(data.error || res.statusText || "Admin login failed.");
      }
    } catch (err) {
      setStatus("err");
      setMsg(`Network error: ${err.message}`);
    }
  };

  return (
    <main className="auth-split auth-admin">
      {/* LEFT: admin form */}
      <section className="panel left">
        <header className="topbar">
          <img src={logo} alt="bnbnet" className="logo" />
        </header>

        <div className="content">
          {/* TOP */}
          <div className="content-top">
            <h1 className="title">Admin Login</h1>
            <p className="subtitle">
              Enter your credentials to access your account
            </p>
          </div>

          {/* MIDDLE: form */}
          <div className="content-middle">
            <form className="form" onSubmit={(e) => e.preventDefault()}>
              <div className="input-group">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={onChange}
                />
              </div>

              <div className="input-group password-field">
                <label htmlFor="password">Password</label>
                <div className="password-wrapper">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={formData.password}
                    onChange={onChange}
                  />
                  <button
                    type="button"
                    className="eye-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <FiEye size={20} />
                    ) : (
                      <FiEyeOff size={20} />
                    )}
                  </button>
                </div>

                <div className="forgot-wrapper">
                  <button
                    type="button"
                    className="forgot-btn"
                    onClick={() => console.log("Admin forgot password")}
                  >
                    Forgot password?
                  </button>
                </div>
              </div>

              {msg && <p className="error-text">{msg}</p>}

              <div className="btn-wrapper">
                <button
                  type="button"
                  className="btn primary"
                  onClick={handleLogin}
                  disabled={status === "loading"}
                  aria-busy={status === "loading"}
                >
                  {status === "loading" ? <Spinner /> : "Login"}
                </button>
              </div>
            </form>
          </div>

          {/* BOTTOM helper link */}
          <div className="content-bottom">
            <p className="foot centered">
              Not an admin? <Link to="/login">Go to user login</Link>
            </p>
          </div>
        </div>
      </section>

      {/* RIGHT hero image */}
      <aside className="panel right">
        <img src={hero} alt="Beachside pool with umbrellas" />
      </aside>
    </main>
  );
}
