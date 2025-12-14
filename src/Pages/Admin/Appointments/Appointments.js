import React, { useState } from "react";
import Sidebar from "../../../Components/Sidebar/Sidebar";
import Topbar from "../../../Components/Topbar/Topbar";
import "./Appointments.css";

function Appointments() {
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      patientName: "John Doe",
      doctorName: "Dr. Smith",
      time: "10:30 AM",
      status: "Pending",
      emergency: false,
    },
    {
      id: 2,
      patientName: "Mary Anne",
      doctorName: "Dr. Hassan",
      time: "11:00 AM",
      status: "Pending",
      emergency: true,
    },
    {
      id: 3,
      patientName: "Adam Lee",
      doctorName: "Dr. Noor",
      time: "12:00 PM",
      status: "Completed",
      emergency: false,
    },
  ]);

  const updateStatus = (id, status) => {
    setAppointments(
      appointments.map((app) =>
        app.id === id ? { ...app, status } : app
      )
    );
  };

  return (
    <div className="admin-dashboard">
      <Sidebar />
      <div className="main-content">
        <Topbar title="Manage Appointments" />

        <section className="appointment-list">
          <h3>All Appointments</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Time</th>
                <th>Status</th>
                <th>Emergency</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments
                .sort((a, b) => b.emergency - a.emergency) // Emergency patients first
                .map((app) => (
                <tr key={app.id} className={app.emergency ? "emergency-row" : ""}>
                  <td>{app.id}</td>
                  <td>{app.patientName}</td>
                  <td>{app.doctorName}</td>
                  <td>{app.time}</td>
                  <td>
                    <span className={`status ${app.status.toLowerCase()}`}>
                      {app.status}
                    </span>
                  </td>
                  <td>{app.emergency ? "Yes" : "No"}</td>
                  <td>
                    {app.status !== "Completed" && (
                      <>
                        <button
                          className="approve-btn"
                          onClick={() => updateStatus(app.id, "Completed")}
                        >
                          Complete
                        </button>
                        <button
                          className="cancel-btn"
                          onClick={() => updateStatus(app.id, "Cancelled")}
                        >
                          Cancel
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}

export default Appointments;
