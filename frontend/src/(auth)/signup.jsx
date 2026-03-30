import React, { useState } from "react";
import "./signup.css";

import hero from "../assets/hero.jpg";
import logo from "../assets/logo.png";
import google from "../assets/icons/google.svg";
import apple from "../assets/icons/apple.svg";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";

export default function SignUp() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
  });

  const [showDevModal, setShowDevModal] = useState(false);

  const API_BASE = import.meta.env.VITE_API_BASE;

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    // basic validation
    if (!formData.firstName.trim())
      return setError("Please enter your first name.");
    if (!formData.lastName.trim())
      return setError("Please enter your last name.");
    if (!formData.username.trim()) return setError("Please choose a username.");
    if (!formData.email.includes("@"))
      return setError("Please enter a valid email.");
    if (formData.password.length < 6)
      return setError("Password must be at least 6 characters long.");

    try {
      const res = await fetch(`${API_BASE}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // REQUIRED for HttpOnly cookie
        body: JSON.stringify({
          first_name: formData.firstName,
          last_name: formData.lastName,
          username: formData.username,
          email: formData.email.toLowerCase(),
          password: formData.password,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        // Cookie is set automatically. No localStorage required.
        navigate("/home", { replace: true });
      } else {
        setError(data.error || "Signup failed.");
      }
    } catch {
      setError("Network error. Please try again.");
    }
  };

  const handleShowPassword = () => setShowPassword(!showPassword);

  return (
    <main className="auth-split">
      {/* LEFT: form */}
      <section className="panel left">
        <header className="topbar">
          <img src={logo} alt="bnbnet" className="logo" />
        </header>

        <div className="content">
          <div className="content-top">
            <h1 className="title">Get Started Now!</h1>
            <p className="subtitle">
              Enter your credentials to access your account
            </p>
          </div>

          <div className="content-middle">
            <form className="form" onSubmit={handleSignup}>
              <div className="input-group">
                <label htmlFor="firstName">First Name</label>
                <input
                  id="firstName"
                  type="text"
                  placeholder="Enter your first name"
                  value={formData.firstName}
                  onChange={handleInputChange}
                />
              </div>

              <div className="input-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  id="lastName"
                  type="text"
                  placeholder="Enter your last name"
                  value={formData.lastName}
                  onChange={handleInputChange}
                />
              </div>

              <div className="input-group">
                <label htmlFor="username">Username</label>
                <input
                  id="username"
                  type="text"
                  placeholder="Choose a username"
                  value={formData.username}
                  onChange={handleInputChange}
                />
              </div>

              <div className="input-group">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleInputChange}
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
                    onChange={handleInputChange}
                  />

                  <button
                    type="button"
                    className="eye-btn"
                    onClick={handleShowPassword}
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
              </div>

              {error && <p className="error-text">{error}</p>}

              <div className="btn-wrapper">
                <button className="btn primary" type="submit">
                  Signup
                </button>
              </div>
            </form>
          </div>

          <div className="content-bottom">
            <div className="divider">
              <span>Or</span>
            </div>

            <div className="social-row centered">
              <button
                className="btn social"
                type="button"
                onClick={() => setShowDevModal(true)}
              >
                <img src={google} alt="Google logo" />
                <span>Sign up with Google</span>
              </button>

              <button
                className="btn social"
                type="button"
                onClick={() => setShowDevModal(true)}
              >
                <img src={apple} alt="Apple logo" />
                <span>Sign up with Apple</span>
              </button>
            </div>

            <p className="foot centered">
              Have an account? <Link to="/login">Sign In</Link>
            </p>
          </div>
        </div>
      </section>

      {/* RIGHT: hero */}
      <aside className="panel right">
        <img src={hero} alt="Beachside pool with umbrellas" />
      </aside>
      {showDevModal && (
        <div
          className="dev-modal-backdrop"
          onClick={() => setShowDevModal(false)}
        >
          <div className="dev-modal" onClick={(e) => e.stopPropagation()}>
            <div className="dev-modal-inner">
              <div className="dev-spinner-wrap">
                <div className="dev-orbit">
                  <div className="dev-orbit-dot" />
                </div>
                <div className="dev-orbit dev-orbit--inner">
                  <div className="dev-orbit-dot" />
                </div>
                <div className="dev-center-orb">
                  <span>bnbnet</span>
                </div>
              </div>

              <h2 className="dev-modal-title">Feature in development</h2>
              <p className="dev-modal-text">
                Social signup is almost ready. In the meantime, you can create
                an account using your email.
              </p>

              <button
                type="button"
                className="dev-btn"
                onClick={() => setShowDevModal(false)}
              >
                <span className="dev-dot" />
                <span>Got it, continue</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
