import React, { useState } from "react";
import "./signup.css";
import "./login.css";
import "../components/InDevelopmentModal/InDevelopmentModal.css";

import hero from "../assets/hero.jpg";
import logo from "../assets/logo.png";
import google from "../assets/icons/google.svg";
import apple from "../assets/icons/apple.svg";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import Spinner from "../components/Spinner";

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [msg, setMsg] = useState("");
  const [status, setStatus] = useState("idle");
  const [formData, setFormData] = useState({ email: "", password: "" });

  const [showDevModal, setShowDevModal] = useState(false);

  const API_BASE = import.meta.env.VITE_API_BASE;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.id]: e.target.value });

  const handleLogin = async (e) => {
    e?.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // REQUIRED to receive JWT cookie
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus("ok");

        // Cookie is automatically saved — no localStorage needed
        navigate("/home", { replace: true });
      } else {
        setStatus("err");
        setMsg(`${data.error || res.statusText}`);
      }
    } catch (err) {
      setStatus("err");
      setMsg(`Network error: ${err.message}`);
    }
  };

  return (
    <main className="auth-split auth-login">
      {/* LEFT: login form */}
      <section className="panel left">
        <header className="topbar">
          <img src={logo} alt="bnbnet" className="logo" />
        </header>

        <div className="content">
          {/* TOP */}
          <div className="content-top">
            <h1 className="title">Welcome back!</h1>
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
                    onClick={() => setShowDevModal(true)}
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

          {/* BOTTOM */}
          <div className="content-bottom">
            <div className="divider">
              <span>Or</span>
            </div>

            <div className="social-row centered">
              <button
                type="button"
                className="btn social"
                onClick={() => setShowDevModal(true)}
              >
                <img src={google} alt="Google" />
                <span>Sign in with Google</span>
              </button>

              <button
                type="button"
                className="btn social"
                onClick={() => setShowDevModal(true)}
              >
                <img src={apple} alt="Apple" />
                <span>Sign in with Apple</span>
              </button>
            </div>

            <p className="foot centered">
              Don’t have an account? <Link to="/signup">Sign Up</Link>
            </p>
          </div>
        </div>
      </section>

      {/* RIGHT */}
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
                Google, Apple and passwordless flows are on the way. For now,
                please continue with your email and password.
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
