import React from "react";
import "./Topbar.css";

function Topbar({ title = "Admin Dashboard" }) {
  return (
    <header className="topbar">
      <h2>{title}</h2>
      <div className="admin-info">
        <span>Welcome, Admin</span>
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="Admin"
          className="admin-avatar"
        />
      </div>
    </header>
  );
}

export default Topbar;
