import React from "react";
import { useNavigate } from "react-router-dom";
import "./PatientDashboard.css";

export default function PatientDashboard() {
  const navigate = useNavigate();

  const handleBookAppointment = () => {
    navigate("/book");
  };

  return (
    <div className="patient-dashboard">
      <h1 className="dashboard-title">Welcome, Patient</h1>
      <p className="dashboard-subtitle">
        Here you can view your appointments or book a new one.
      </p>

      <div className="dashboard-actions">
        <button className="book-btn" onClick={handleBookAppointment}>
          📅 Book Appointment
        </button>
      </div>

      <div className="appointments-section">
        <h2>Your Appointments</h2>
        <table className="appointment-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Doctor</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2025-11-10</td>
              <td>10:00 AM</td>
              <td>Dr. Ramesh Kumar</td>
              <td>Confirmed</td>
            </tr>
            <tr>
              <td>2025-11-12</td>
              <td>02:00 PM</td>
              <td>Dr. Priya Menon</td>
              <td>Pending</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
