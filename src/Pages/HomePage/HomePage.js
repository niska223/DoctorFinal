import React from "react";
import "./HomePage.css";

function Home() {
  return (
    <div className="home">
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">Smart Doctor System</div>
        <nav>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="/login" className="login-btn">Login</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Smart Doctor System</h1>
          <p>
            A modern solution to manage patient appointments, medical records,
            and doctor-patient communications — efficiently and securely.
          </p>
          <div className="hero-buttons">
            <a href="/login" className="btn primary">Login</a>
            <a href="/register" className="btn secondary">Register</a>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2966/2966489.png"
            alt="Doctor illustration"
          />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <h2>Features</h2>
        <div className="feature-grid">
          <div className="feature">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3209/3209887.png"
              alt="Appointments"
            />
            <h3>Appointment Management</h3>
            <p>Schedule and manage patient appointments easily and quickly.</p>
          </div>
          <div className="feature">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2920/2920223.png"
              alt="Records"
            />
            <h3>Patient Records</h3>
            <p>Access, update, and store patient details securely in real time.</p>
          </div>
          <div className="feature">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3602/3602123.png"
              alt="Reports"
            />
            <h3>Reports & Analytics</h3>
            <p>Gain insights with powerful reports and performance analytics.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <h2>About Us</h2>
        <p>
          Smart Doctor System bridges the gap between doctors and patients
          through an intelligent, easy-to-use platform that makes healthcare
          management simple and efficient.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Smart Doctor System | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default Home;
