import React from "react";
import { useNavigate } from "react-router-dom";
import "./RoleSelection.css";

export default function RoleSelection() {
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    localStorage.setItem("userRole", role);
    navigate("/login");
  };

  return (
    <div className="role-page">
      <div className="role-card">
        <h2 className="role-title">Select Your Role</h2>
        <p className="role-subtitle">Choose your role to continue using the HealthCare+ platform.</p>
        <div className="role-buttons">
          <button onClick={() => handleRoleSelect("patient")} className="role-btn patient">
            👩‍⚕️ Patient <span>View or Book Appointments</span>
          </button>
          <button onClick={() => handleRoleSelect("doctor")} className="role-btn doctor">
            🩺 Doctor <span>View or Create Patient Records</span>
          </button>
          <button onClick={() => handleRoleSelect("admin")} className="role-btn admin">
            🧑‍💼 Admin <span>Register & Manage Doctors</span>
          </button>
        </div>
      </div>
    </div>
  );
}
