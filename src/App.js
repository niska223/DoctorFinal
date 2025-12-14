import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./Pages/HomePage/HomePage";
import Login from "./Pages/Login/Login";
import AdminDashboard from "./Pages/Admin/AdminDashboard/AdminDashboard";
import Doctors from "./Pages/Admin/Doctors/Doctors";
import Patients from "./Pages/Admin/Patients/Patients";
import Appointments from "./Pages/Admin/Appointments/Appointments";
import Schedules from "./Pages/Admin/Schedules/Schedules";
import Pharmacy from "./Pages/Admin/Pharmacy/Pharmacy";
import DoctorDashboard from "./Pages/Doctor/DoctorDashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/AdminDashboard" element={<AdminDashboard />} />
        <Route path="/admin/doctors" element={<Doctors />} />
        <Route path="/admin/patients" element={<Patients />} />
        <Route path="/admin/appointments" element={<Appointments />} />
        <Route path="/admin/schedules" element={<Schedules />} />
        <Route path="/admin/pharmacy" element={<Pharmacy />} />
        <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
