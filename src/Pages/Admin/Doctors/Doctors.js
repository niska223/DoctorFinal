import React, { useState } from "react";
import Sidebar from "../../../Components/Sidebar/Sidebar";
import Topbar from "../../../Components/Topbar/Topbar";
import "./Doctors.css";

function Doctors() {
  const [doctors, setDoctors] = useState([
    { id: 1, name: "Dr. Smith", specialization: "Cardiology", hospital: "City Hospital" },
    { id: 2, name: "Dr. Hassan", specialization: "Dermatology", hospital: "Metro Clinic" },
  ]);

  const [newDoctor, setNewDoctor] = useState({
    name: "",
    specialization: "",
    hospital: "",
  });

  const handleChange = (e) => {
    setNewDoctor({ ...newDoctor, [e.target.name]: e.target.value });
  };

  const addDoctor = (e) => {
    e.preventDefault();
    if (!newDoctor.name || !newDoctor.specialization || !newDoctor.hospital) return;
    const newId = doctors.length ? doctors[doctors.length - 1].id + 1 : 1;
    setDoctors([...doctors, { id: newId, ...newDoctor }]);
    setNewDoctor({ name: "", specialization: "", hospital: "" });
  };

  const deleteDoctor = (id) => {
    setDoctors(doctors.filter((doc) => doc.id !== id));
  };

  const updateDoctor = (id, field, value) => {
    setDoctors(
      doctors.map((doc) =>
        doc.id === id ? { ...doc, [field]: value } : doc
      )
    );
  };

  return (
    <div className="admin-dashboard">
      <Sidebar />
      <div className="main-content">
        <Topbar title="Manage Doctors" />

        {/* Add Doctor Form */}
        <section className="add-doctor">
          <h3>Add Doctor</h3>
          <form onSubmit={addDoctor}>
            <input
              type="text"
              name="name"
              placeholder="Doctor Name"
              value={newDoctor.name}
              onChange={handleChange}
            />
            <input
              type="text"
              name="specialization"
              placeholder="Specialization"
              value={newDoctor.specialization}
              onChange={handleChange}
            />
            <input
              type="text"
              name="hospital"
              placeholder="Hospital"
              value={newDoctor.hospital}
              onChange={handleChange}
            />
            <button type="submit">Add</button>
          </form>
        </section>

        {/* Doctors Table */}
        <section className="doctor-list">
          <h3>All Doctors</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Specialization</th>
                <th>Hospital</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map((doc) => (
                <tr key={doc.id}>
                  <td>{doc.id}</td>
                  <td
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => updateDoctor(doc.id, "name", e.target.textContent)}
                  >
                    {doc.name}
                  </td>
                  <td
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) =>
                      updateDoctor(doc.id, "specialization", e.target.textContent)
                    }
                  >
                    {doc.specialization}
                  </td>
                  <td
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) =>
                      updateDoctor(doc.id, "hospital", e.target.textContent)
                    }
                  >
                    {doc.hospital}
                  </td>
                  <td>
                    <button className="delete-btn" onClick={() => deleteDoctor(doc.id)}>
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

export default Doctors;
