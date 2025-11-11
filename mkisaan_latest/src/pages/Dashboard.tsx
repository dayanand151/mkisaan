import React from "react";
import logo from "../assets/mkisaan_logo.jpg";

type User = {
  firstName?: string;
  lastName?: string;
  role?: string;
  mobile?: string;
  email?: string;
};

type Props = {
  onAddProduct?: () => void; // optional callback to open create-product flow later
};

export default function Dashboard({ onAddProduct }: Props) {
  const user: User = (() => {
    try {
      return JSON.parse(localStorage.getItem("mk_user") || "{}");
    } catch {
      return {};
    }
  })();

  const fullName =
    [user.firstName, user.lastName].filter(Boolean).join(" ") || "User";

  const lastLogin =
    localStorage.getItem("mk_last_login") || new Date().toLocaleString();

  const initial =
    fullName && fullName.trim().length > 0
      ? fullName.trim().charAt(0).toUpperCase()
      : "U";

  const handleAddProduct = () => {
    if (onAddProduct) return onAddProduct();
    alert("Add Product: hook this to your create-product flow.");
  };

  return (
    <div className="dash-page" style={{ minHeight: "100vh", background: "#e7f0e9" }}>
      {/* Top brand bar */}
      <header className="dash-topbar">
        <div className="dash-brand">
          <img src={logo} alt="mkisaan logo" className="dash-logo" />
          <span className="dash-title">mkisaan</span>
        </div>
      </header>

      {/* Main two-column layout */}
      <div className="dashboard-wrapper">
        {/* Welcome tile (center-left, bold) */}
        <section className="welcome-card card">
          <h1>Welcome to Mkisaan</h1>
          <p>Create a new product listing and reach traders quickly.</p>
          <button className="add-product-btn" onClick={handleAddProduct}>
            + Add Product
          </button>
        </section>

        {/* Profile tile (right) */}
        <aside className="profile-card card">
          <div className="profile-header">
            <div className="profile-avatar" aria-hidden="true">
              {initial}
            </div>
            <div>
              <div className="profile-info-name">{fullName}</div>
              <div className="profile-info-role">
                Role: {user.role ? capitalize(user.role) : "—"}
              </div>
              {user.mobile && (
                <div className="profile-info-role">Mobile: {user.mobile}</div>
              )}
            </div>
          </div>

          <div className="stat-box">
            <div className="stat-title">Active listings</div>
            <div className="stat-value">3</div>
          </div>

          <div className="stat-box">
            <div className="stat-title">Last login</div>
            <div className="stat-value">{lastLogin}</div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function capitalize(s?: string) {
  if (!s || s.length === 0) return s || "";
  return s.charAt(0).toUpperCase() + s.slice(1);
}