// DashBoard Implementation ======================================================

import React, { useState } from "react";
import bgImage from "./assets/mkisaan.jpg";
import logo from "./assets/mkisaan_logo.jpg";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import "./App.css";

const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:4001";

function App(): JSX.Element {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [mobile, setMobile] = useState("");
  const [loginOtpSent, setLoginOtpSent] = useState(false);
  const [loginOtp, setLoginOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState<"home" | "signup" | "dashboard">("home");

  // ---- Request OTP (Login)
  const requestLoginOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!mobile) return alert("Enter mobile number");
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/request-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, purpose: "login" }),
      });
      const data = await res.json();
      if (!res.ok) return alert(data.message || "Failed to request OTP");
      setLoginOtpSent(true);
      if (data.otp) alert(`DEV OTP: ${data.otp}`);
    } catch (err) {
      console.error(err);
      alert("Request OTP failed");
    } finally {
      setLoading(false);
    }
  };

  // ---- Verify OTP (Login)
  const verifyLoginOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!loginOtp) return alert("Enter OTP");
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, otp: loginOtp }),
      });
      const data = await res.json();
      if (!res.ok) return alert(data.message || "OTP verify failed");

      localStorage.setItem("mk_token", data.token);
      localStorage.setItem("mk_user", JSON.stringify(data.user));
      localStorage.setItem("mk_last_login", new Date().toLocaleString());

      setShowLoginModal(false);
      setMobile("");
      setLoginOtp("");
      setLoginOtpSent(false);
      setPage("dashboard"); // ✅ redirect
    } catch (err) {
      console.error(err);
      alert("Verify OTP failed");
    } finally {
      setLoading(false);
    }
  };

  // ---- Page switch
  if (page === "signup")
    return <Signup onBack={() => setPage("home")} onSuccess={() => setPage("dashboard")} />;

  if (page === "dashboard") return <Dashboard onAddProduct={() => alert("Hook to create-product")} />;

  // ---- Home
  return (
    <div className="app-background" style={{ backgroundImage: `url(${bgImage})` }}>
      {/* Header */}
      <header className="app-header">
        <div className="logo-section" role="img" aria-label="mkisaan logo">
          <img src={logo} alt="mkisaan logo" className="logo-img" />
          <span className="logo-text">mkisaan</span>
        </div>
      </header>

      {/* Hero Text & Buttons */}
      <section className="hero-text" aria-labelledby="hero-heading">
        <h1 id="hero-heading">
          Empowering farmers.
          <br />
          Connecting India’s markets.
        </h1>

        <div className="hero-buttons" role="group" aria-label="Primary actions">
          <button className="btn btn-ghost" type="button" onClick={() => setShowLoginModal(true)}>
            Log in
          </button>
          <button className="btn btn-ghost" type="button" onClick={() => setPage("signup")}>
            Sign up
          </button>
        </div>
      </section>

      {/* Login Modal */}
      {showLoginModal && (
        <div
          className="modal-overlay"
          onMouseDown={() => {
            setShowLoginModal(false);
            setLoginOtpSent(false);
            setMobile("");
            setLoginOtp("");
          }}
        >
          <div
            className="modal-card"
            onMouseDown={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <h2>Log in</h2>

            {!loginOtpSent ? (
              <>
                <p className="muted">Enter your mobile number to receive OTP</p>
                <form onSubmit={requestLoginOtp} className="login-form">
                  <label className="input-label">
                    Mobile number
                    <input
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]{10,15}"
                      placeholder="e.g. 9876543210"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      required
                    />
                  </label>

                  <div className="modal-actions">
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => {
                        setShowLoginModal(false);
                        setMobile("");
                      }}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn" disabled={loading}>
                      {loading ? "Sending..." : "Continue"}
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <>
                <p className="muted">Enter the 4-digit OTP sent to {mobile}</p>
                <form onSubmit={verifyLoginOtp} className="login-form">
                  <label className="input-label">
                    OTP
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="\d{4}"
                      placeholder="1234"
                      value={loginOtp}
                      onChange={(e) => setLoginOtp(e.target.value)}
                      required
                    />
                  </label>

                  <div className="modal-actions">
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => {
                        setLoginOtpSent(false);
                        setLoginOtp("");
                      }}
                    >
                      Back
                    </button>
                    <button type="submit" className="btn" disabled={loading}>
                      {loading ? "Verifying..." : "Verify"}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

