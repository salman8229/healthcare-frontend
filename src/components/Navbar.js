import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">🏥 HealthCare+</div>
      <div className="nav-links">
        <NavLink 
          to="/" 
          end
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Home
        </NavLink>

        <NavLink 
          to="/book"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Book Appointment
        </NavLink>

        <NavLink 
          to="/login"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Login
        </NavLink>
      </div>
    </nav>
  );
}
