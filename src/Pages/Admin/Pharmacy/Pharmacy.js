import React, { useState } from "react";
import Sidebar from "../../../Components/Sidebar/Sidebar";
import Topbar from "../../../Components/Topbar/Topbar";
import "./Pharmacy.css";

function Pharmacy() {
  const [pharmacies, setPharmacies] = useState([
    { id: 1, name: "HealthPlus Pharmacy", hospital: "City Hospital", location: "Colombo" },
    { id: 2, name: "CareMed Pharmacy", hospital: "Amal Hospital", location: "Kandy" },
  ]);

  const [newPharmacy, setNewPharmacy] = useState({
    name: "",
    hospital: "",
    location: "",
  });

  const handleChange = (e) => {
    setNewPharmacy({ ...newPharmacy, [e.target.name]: e.target.value });
  };

  const addPharmacy = (e) => {
    e.preventDefault();
    if (!newPharmacy.name || !newPharmacy.hospital || !newPharmacy.location) return;
    const newId = pharmacies.length ? pharmacies[pharmacies.length - 1].id + 1 : 1;
    setPharmacies([...pharmacies, { id: newId, ...newPharmacy }]);
    setNewPharmacy({ name: "", hospital: "", location: "" });
  };

  const deletePharmacy = (id) => {
    setPharmacies(pharmacies.filter((p) => p.id !== id));
  };

  const updatePharmacy = (id, field, value) => {
    setPharmacies(
      pharmacies.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  return (
    <div className="admin-dashboard">
      <Sidebar />
      <div className="main-content">
        <Topbar title="Manage Pharmacies" />

        {/* Add Pharmacy Form */}
        <section className="add-pharmacy">
          <h3>Add Pharmacy</h3>
          <form onSubmit={addPharmacy}>
            <input
              type="text"
              name="name"
              placeholder="Pharmacy Name"
              value={newPharmacy.name}
              onChange={handleChange}
            />
            <input
              type="text"
              name="hospital"
              placeholder="Hospital Name"
              value={newPharmacy.hospital}
              onChange={handleChange}
            />
            <input
              type="text"
              name="location"
              placeholder="Location"
              value={newPharmacy.location}
              onChange={handleChange}
            />
            <button type="submit">Add</button>
          </form>
        </section>

        {/* Pharmacy Table */}
        <section className="pharmacy-list">
          <h3>All Pharmacies</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Hospital</th>
                <th>Location</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pharmacies.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => updatePharmacy(p.id, "name", e.target.textContent)}
                  >
                    {p.name}
                  </td>
                  <td
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => updatePharmacy(p.id, "hospital", e.target.textContent)}
                  >
                    {p.hospital}
                  </td>
                  <td
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => updatePharmacy(p.id, "location", e.target.textContent)}
                  >
                    {p.location}
                  </td>
                  <td>
                    <button className="delete-btn" onClick={() => deletePharmacy(p.id)}>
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

export default Pharmacy;
