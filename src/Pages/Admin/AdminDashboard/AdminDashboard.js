import React from "react";
import Sidebar from "../../../Components/Sidebar/Sidebar";
import Topbar from "../../../Components/Topbar/Topbar";
import "./AdminDashboard.css";

function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      <Sidebar />

      <div className="main-content">
        <Topbar />

        {/* Dashboard Overview */}
        <section className="overview">
          <div className="card">
            <h3>Total Doctors</h3>
            <p>12</p>
          </div>
          <div className="card">
            <h3>Total Patients</h3>
            <p>124</p>
          </div>
          <div className="card">
            <h3>Appointments Today</h3>
            <p>35</p>
          </div>
          <div className="card">
            <h3>Available Pharmacies</h3>
            <p>8</p>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="recent">
          <h3>Recent Appointments</h3>
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>John Doe</td>
                <td>Dr. Smith</td>
                <td>10:30 AM</td>
                <td><span className="status completed">Completed</span></td>
              </tr>
              <tr>
                <td>Mary Anne</td>
                <td>Dr. Hassan</td>
                <td>11:00 AM</td>
                <td><span className="status pending">Pending</span></td>
              </tr>
              <tr>
                <td>Adam Lee</td>
                <td>Dr. Noor</td>
                <td>12:00 PM</td>
                <td><span className="status cancelled">Cancelled</span></td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}

export default AdminDashboard;
