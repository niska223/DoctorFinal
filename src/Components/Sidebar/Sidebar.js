import React from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">Admin Panel</div>
      <nav>
        <Link to="/AdminDashboard">Dashboard</Link>
        <Link to="/admin/doctors">Doctors</Link>
        <Link to="/admin/patients">Patients</Link>
        <Link to="/admin/appointments">Appointments</Link>
        <Link to="/admin/schedules">Schedules</Link>
        <Link to="/admin/pharmacy">Pharmacy</Link>
        <Link to="/login">Logout</Link>
      </nav>
    </aside>
  );
}

export default Sidebar;
