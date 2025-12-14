import React, { useState } from "react";
import Sidebar from "../../../Components/Sidebar/Sidebar";
import Topbar from "../../../Components/Topbar/Topbar";
import "./Patients.css";

function Patients() {
  const [patients, setPatients] = useState([
    { id: 1, name: "John Doe", age: 30, gender: "Male", phone: "0771234567" },
    { id: 2, name: "Mary Anne", age: 25, gender: "Female", phone: "0779876543" },
  ]);

  const [newPatient, setNewPatient] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
  });

  const handleChange = (e) => {
    setNewPatient({ ...newPatient, [e.target.name]: e.target.value });
  };

  const addPatient = (e) => {
    e.preventDefault();
    if (!newPatient.name || !newPatient.age || !newPatient.gender || !newPatient.phone)
      return;
    const newId = patients.length ? patients[patients.length - 1].id + 1 : 1;
    setPatients([...patients, { id: newId, ...newPatient }]);
    setNewPatient({ name: "", age: "", gender: "", phone: "" });
  };

  const deletePatient = (id) => {
    setPatients(patients.filter((p) => p.id !== id));
  };

  const updatePatient = (id, field, value) => {
    setPatients(
      patients.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  return (
    <div className="admin-dashboard">
      <Sidebar />
      <div className="main-content">
        <Topbar title="Manage Patients" />

        {/* Add Patient Form */}
        <section className="add-patient">
          <h3>Add Patient</h3>
          <form onSubmit={addPatient}>
            <input
              type="text"
              name="name"
              placeholder="Patient Name"
              value={newPatient.name}
              onChange={handleChange}
            />
            <input
              type="number"
              name="age"
              placeholder="Age"
              value={newPatient.age}
              onChange={handleChange}
            />
            <select
              name="gender"
              value={newPatient.gender}
              onChange={handleChange}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={newPatient.phone}
              onChange={handleChange}
            />
            <button type="submit">Add</button>
          </form>
        </section>

        {/* Patients Table */}
        <section className="patient-list">
          <h3>All Patients</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => updatePatient(p.id, "name", e.target.textContent)}
                  >
                    {p.name}
                  </td>
                  <td
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => updatePatient(p.id, "age", e.target.textContent)}
                  >
                    {p.age}
                  </td>
                  <td
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => updatePatient(p.id, "gender", e.target.textContent)}
                  >
                    {p.gender}
                  </td>
                  <td
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => updatePatient(p.id, "phone", e.target.textContent)}
                  >
                    {p.phone}
                  </td>
                  <td>
                    <button className="delete-btn" onClick={() => deletePatient(p.id)}>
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

export default Patients;
