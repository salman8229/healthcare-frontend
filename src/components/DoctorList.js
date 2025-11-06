import React from "react";
import "./DoctorList.css";

const doctors = [
  { id: 1, name: "Dr. Ramesh Kumar", specialty: "Cardiologist", experience: "10 years" },
  { id: 2, name: "Dr. Priya Menon", specialty: "Dermatologist", experience: "7 years" },
  { id: 3, name: "Dr. Arjun Singh", specialty: "Orthopedic", experience: "12 years" },
];

export default function DoctorList() {
  return (
    <div className="doctor-list-container">
      <h2>Our Top Specialists</h2>
      <div className="doctor-grid">
        {doctors.map((doc) => (
          <div className="doctor-card" key={doc.id}>
            <img src="/doctor-avatar.png" alt={doc.name} />
            <h3>{doc.name}</h3>
            <p>{doc.specialty}</p>
            <small>{doc.experience}</small>
            <button>Book Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}
