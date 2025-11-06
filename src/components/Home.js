import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="home-text">
          <h1>Book Doctor Appointments Instantly</h1>
          <p>
            Consult trusted specialists online or in person — anytime, anywhere.
            Get expert healthcare with just a few clicks.
          </p>
          <button onClick={() => navigate("/book")}>Book an Appointment</button>
        </div>
        <div className="home-image">
          <img src="/doctor-illustration.png" alt="Doctor Consultation" />
        </div>
      </div>

      <div className="home-stats">
        <div>
          <h2>500+</h2>
          <p>Verified Doctors</p>
        </div>
        <div>
          <h2>10K+</h2>
          <p>Appointments Booked</p>
        </div>
        <div>
          <h2>24/7</h2>
          <p>Online Support</p>
        </div>
      </div>
    </div>
  );
}
