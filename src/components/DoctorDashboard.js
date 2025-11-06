import React, { useState } from "react";
import "./DoctorDashboard.css";

export default function DoctorDashboard() {
  const [records] = useState([
    { id: 1, patientName: "John Doe", date: "2025-11-08", time: "10:00 AM", doctor: "Dr. Smith" },
    { id: 2, patientName: "Jane Miller", date: "2025-11-09", time: "11:30 AM", doctor: "Dr. Smith" },
    { id: 3, patientName: "Robert Brown", date: "2025-11-10", time: "02:15 PM", doctor: "Dr. Smith" },
  ]);

  return (
    <div className="doctor-dashboard">
      <h1 className="dashboard-title">Welcome, Doctor</h1>
      <p className="dashboard-subtitle">
        Here you can view and manage patient appointment records.
      </p>

      <table className="records-table">
        <thead>
          <tr>
            <th>Patient Name</th>
            <th>Date</th>
            <th>Time</th>
            <th>Doctor</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record.id}>
              <td>{record.patientName}</td>
              <td>{record.date}</td>
              <td>{record.time}</td>
              <td>{record.doctor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
