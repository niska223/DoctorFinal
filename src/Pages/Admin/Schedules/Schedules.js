import React, { useState } from "react";
import Sidebar from "../../../Components/Sidebar/Sidebar";
import Topbar from "../../../Components/Topbar/Topbar";
import "./Schedules.css";

function Schedules() {
  const [schedules, setSchedules] = useState([
    { id: 1, doctor: "Dr. Smith", date: "2025-11-15", startTime: "10:00", endTime: "14:00" },
    { id: 2, doctor: "Dr. Hassan", date: "2025-11-15", startTime: "12:00", endTime: "16:00" },
  ]);

  const [newSchedule, setNewSchedule] = useState({
    doctor: "",
    date: "",
    startTime: "",
    endTime: "",
  });

  const handleChange = (e) => {
    setNewSchedule({ ...newSchedule, [e.target.name]: e.target.value });
  };

  const addSchedule = (e) => {
    e.preventDefault();
    if (!newSchedule.doctor || !newSchedule.date || !newSchedule.startTime || !newSchedule.endTime)
      return;
    const newId = schedules.length ? schedules[schedules.length - 1].id + 1 : 1;
    setSchedules([...schedules, { id: newId, ...newSchedule }]);
    setNewSchedule({ doctor: "", date: "", startTime: "", endTime: "" });
  };

  const deleteSchedule = (id) => {
    setSchedules(schedules.filter((s) => s.id !== id));
  };

  const updateSchedule = (id, field, value) => {
    setSchedules(
      schedules.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  return (
    <div className="admin-dashboard">
      <Sidebar />
      <div className="main-content">
        <Topbar title="Manage Schedules" />

        {/* Add Schedule Form */}
        <section className="add-schedule">
          <h3>Add Schedule</h3>
          <form onSubmit={addSchedule}>
            <input
              type="text"
              name="doctor"
              placeholder="Doctor Name"
              value={newSchedule.doctor}
              onChange={handleChange}
            />
            <input
              type="date"
              name="date"
              value={newSchedule.date}
              onChange={handleChange}
            />
            <input
              type="time"
              name="startTime"
              value={newSchedule.startTime}
              onChange={handleChange}
            />
            <input
              type="time"
              name="endTime"
              value={newSchedule.endTime}
              onChange={handleChange}
            />
            <button type="submit">Add</button>
          </form>
        </section>

        {/* Schedules Table */}
        <section className="schedule-list">
          <h3>All Schedules</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Start Time</th>
                <th>End Time</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {schedules.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => updateSchedule(s.id, "doctor", e.target.textContent)}
                  >
                    {s.doctor}
                  </td>
                  <td
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => updateSchedule(s.id, "date", e.target.textContent)}
                  >
                    {s.date}
                  </td>
                  <td
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => updateSchedule(s.id, "startTime", e.target.textContent)}
                  >
                    {s.startTime}
                  </td>
                  <td
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => updateSchedule(s.id, "endTime", e.target.textContent)}
                  >
                    {s.endTime}
                  </td>
                  <td>
                    <button className="delete-btn" onClick={() => deleteSchedule(s.id)}>
                      Delete
                    </button>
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

export default Schedules;
