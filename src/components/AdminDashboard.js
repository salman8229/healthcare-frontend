import React, { useState } from "react";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const [doctors, setDoctors] = useState([
    { id: 1, name: "Dr. Ramesh Kumar", specialty: "Cardiologist", contact: "ramesh@healthcare.com" },
    { id: 2, name: "Dr. Priya Menon", specialty: "Dermatologist", contact: "priya@healthcare.com" },
    { id: 3, name: "Dr. Arjun Singh", specialty: "Orthopedic", contact: "arjun@healthcare.com" },
  ]);

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <h1>👨‍⚕️ HealthCare+ Admin Dashboard</h1>
        <p>Welcome, Administrator! Manage registered doctors below.</p>
      </header>

      <section className="doctor-section">
        <h2>Registered Doctors</h2>

        <div className="doctor-list">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="doctor-card">
              <h3>{doctor.name}</h3>
              <p><strong>Specialty:</strong> {doctor.specialty}</p>
              <p><strong>Contact:</strong> {doctor.contact}</p>
              <button className="remove-btn">Remove</button>
            </div>
          ))}
        </div>

        <button className="add-doctor-btn">+ Add New Doctor</button>
      </section>
    </div>
  );
}
