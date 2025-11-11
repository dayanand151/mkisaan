import React, { useState } from "react";
import logo from "../assets/mkisaan_logo.jpg";
import bgImage from "../assets/mkisaan.jpg";

const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:4001";

type Props = {
  onBack: () => void;
  onSuccess?: () => void; // called after successful OTP verification
};

export default function Signup({ onBack, onSuccess }: Props) {
  const [firstName, setFirstName] = useState("");
  const [lastName,  setLastName]  = useState("");
  const [email,     setEmail]     = useState("");
  const [mobile,    setMobile]    = useState("");
  const [role,      setRole]      = useState<"farmer" | "trader">("farmer");

  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  const requestSignupOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!firstName || !lastName || !email || !mobile) {
      return alert("Please fill all fields");
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/request-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          purpose: "signup",
          firstName,
          lastName,
          email,
          mobile,
          role,
        }),
      });
      const data = await res.json();
      if (!res.ok) return alert(data.message || "Failed to request OTP");
      setOtpSent(true);
      if (data.otp) alert(`DEV OTP: ${data.otp}`);
    } catch (err) {
      console.error(err);
      alert("Request OTP failed");
    } finally {
      setLoading(false);
    }
  };

  const verifySignupOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!otp) return alert("Enter OTP");

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, otp }),
      });
      const data = await res.json();
      if (!res.ok) return alert(data.message || "OTP verify failed");

      localStorage.setItem("mk_token", data.token);
      localStorage.setItem("mk_user", JSON.stringify(data.user));
      localStorage.setItem("mk_last_login", new Date().toLocaleString());
      alert("Signup & verification success (dev)");

      if (onSuccess) onSuccess();
      else onBack();
    } catch (err) {
      console.error(err);
      alert("Verify OTP failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="app-background signup-bg"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <header className="app-header">
        <div
          className="logo-section"
          onClick={onBack}
          style={{ cursor: "pointer" }}
          role="img"
          aria-label="mkisaan logo"
        >
          <img src={logo} alt="mkisaan logo" className="logo-img" />
          <span className="logo-text">mkisaan</span>
        </div>
      </header>

      <main className="signup-card-wrap">
        <div className="signup-card">
          <h2>Create an account</h2>

          {!otpSent ? (
            <form onSubmit={requestSignupOtp} className="signup-form">
              <div className="grid-2">
                <label>
                  First name
                  <input
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </label>
                <label>
                  Last name
                  <input
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </label>
              </div>

              <label>
                Email
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>

              <label>
                Mobile
                <input
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="e.g. 9876543210"
                />
              </label>

              <label>
                Role
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as "farmer" | "trader")}
                >
                  <option value="farmer">Farmer</option>
                  <option value="trader">Trader</option>
                </select>
              </label>

              <div className="modal-actions" style={{ marginTop: 16 }}>
                <button type="button" className="btn btn-outline" onClick={onBack}>
                  Back
                </button>
                <button type="submit" className="btn" disabled={loading}>
                  {loading ? "Requesting..." : "Continue"}
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={verifySignupOtp} className="signup-form">
              <p className="muted">Enter the 4-digit OTP sent to {mobile}</p>
              <label>
                OTP
                <input
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="1234"
                  inputMode="numeric"
                />
              </label>

              <div className="modal-actions" style={{ marginTop: 16 }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setOtp("");
                    setOtpSent(false);
                  }}
                >
                  Back
                </button>
                <button type="submit" className="btn" disabled={loading}>
                  {loading ? "Verifying..." : "Create account"}
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}