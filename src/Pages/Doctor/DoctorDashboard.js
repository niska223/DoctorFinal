import React, { useState, useEffect } from "react";
import "./DoctorDashboard.css";

const DoctorDashboard = () => {
  const [availability, setAvailability] = useState("Available");
  const [appointments, setAppointments] = useState([]);
  const [message, setMessage] = useState("");

  // Simulate fetching appointments
  useEffect(() => {
    // Example data
    setAppointments([
      {
        id: 1,
        patientName: "John Doe",
        time: "09:00 AM",
        type: "Normal",
        status: "Confirmed",
      },
      {
        id: 2,
        patientName: "Jane Smith",
        time: "09:30 AM",
        type: "Emergency",
        status: "Urgent",
      },
      {
        id: 3,
        patientName: "Mark Lee",
        time: "10:00 AM",
        type: "Follow-up",
        status: "Confirmed",
      },
    ]);
  }, []);

  const handleAvailabilityChange = (e) => {
    setAvailability(e.target.value);
    setMessage(`Your status has been updated to "${e.target.value}"`);
  };

  const notifyDelay = (patientName) => {
    alert(`Notification sent to ${patientName} about the delay.`);
  };

  // Sort urgent or confirmed first — dynamic prioritization
  const sortedAppointments = [...appointments].sort((a, b) => {
    const priority = { Urgent: 1, Confirmed: 2, Normal: 3 };
    return priority[a.status] - priority[b.status];
  });

  return (
    <div className="doctor-dashboard">
      <h2>Doctor Dashboard</h2>

      {/* Availability Section */}
      <div className="availability-section">
        <h3>Your Availability</h3>
        <select value={availability} onChange={handleAvailabilityChange}>
          <option value="Available">Available</option>
          <option value="Busy">Busy</option>
          <option value="On Leave">On Leave</option>
        </select>
        {message && <p className="status-message">{message}</p>}
      </div>

      {/* Appointments Section */}
      <div className="appointments-section">
        <h3>Today's Appointments</h3>
        <table className="appointments-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Time</th>
              <th>Type</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {sortedAppointments.map((appt) => (
              <tr
                key={appt.id}
                className={
                  appt.status === "Urgent" ? "urgent-row" : "normal-row"
                }
              >
                <td>{appt.patientName}</td>
                <td>{appt.time}</td>
                <td>{appt.type}</td>
                <td>{appt.status}</td>
                <td>
                  <button
                    className="notify-btn"
                    onClick={() => notifyDelay(appt.patientName)}
                  >
                    Notify Delay
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DoctorDashboard;
