import React, { useEffect, useState } from "react";
import logo from "../assets/mkisaan_logo.jpg";

interface User {
  firstName?: string;
  lastName?: string;
  mobile?: string;
  role?: string;
  email?: string;
  lastLogin?: string;
}

const Dashboard: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const data = localStorage.getItem("mk_user");
    if (data) setUser(JSON.parse(data));
  }, []);

  const initial =
    (user?.firstName || user?.lastName || "U").trim().charAt(0).toUpperCase();

  return (
    <div className="dashboard-container">
      {/* Pink header strip */}
      <header className="dashboard-header">
        <div className="logo-section">
          <img src={logo} alt="mkisaan logo" className="logo-img" />
          <span className="logo-text">mkisaan</span>
        </div>
      </header>

      {/* Main (two column grid, left-centered vertically) */}
      <div className="dashboard-wrapper">
        {/* Welcome tile */}
        <section className="welcome-tile">
          <h1 className="welcome-title">Welcome to Mkisaan</h1>
          <p className="welcome-sub">
            Create a new product listing and reach traders quickly.
          </p>
          <button className="add-product-btn" onClick={() => alert("TODO: Add Product flow")}>
            + Add Product
          </button>
        </section>

        {/* Profile tile */}
        <aside className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">{initial}</div>
            <div className="profile-info">
              <h2 className="profile-name">
                {(user?.firstName || "") + " " + (user?.lastName || "")}
              </h2>

              {user?.role && (
                <span className="role-badge">
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </span>
              )}

              {user?.mobile && <p className="profile-mobile">📱 {user.mobile}</p>}
              {user?.email && <p className="profile-email">✉️ {user.email}</p>}

              <p className="profile-meta">
                Member since: {user?.lastLogin || localStorage.getItem("mk_last_login") || "—"}
              </p>
            </div>
          </div>

          {/* stats grid */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-title">Active listings</div>
              <div className="stat-value">3</div>
            </div>
            <div className="stat-card">
              <div className="stat-title">Pending inquiries</div>
              <div className="stat-value">5</div>
            </div>
            <div className="stat-card">
              <div className="stat-title">Total products</div>
              <div className="stat-value">8</div>
            </div>
          </div>

          {/* last login */}
          <div className="profile-stat">
            <p className="stat-title">Last login</p>
            <p className="stat-value">
              {user?.lastLogin || localStorage.getItem("mk_last_login") || "—"}
            </p>
          </div>

          {/* actions */}
          <div className="profile-actions">
            <button className="btn-outline-small" onClick={() => alert("Edit profile")}>
              Edit profile
            </button>
            <button className="btn-outline-small" onClick={() => alert("View products")}>
              View products
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Dashboard;