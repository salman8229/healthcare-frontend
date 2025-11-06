import React, { useState } from "react";
import "./BookAppointment.css";

export default function BookAppointment() {
  const [form, setForm] = useState({
    name: "",
    doctor: "",
    date: "",
    time: "",
    symptoms: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Appointment booked:", form);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="appointment-container">
      <h2>Book an Appointment</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Full Name" onChange={handleChange} required />
        <input name="doctor" placeholder="Doctor's Name" onChange={handleChange} required />
        <input type="date" name="date" onChange={handleChange} required />
        <input type="time" name="time" onChange={handleChange} required />
        <textarea name="symptoms" placeholder="Describe your symptoms" onChange={handleChange} />
        <button type="submit">Confirm Booking</button>
      </form>
      {success && <p className="success-msg">✅ Appointment booked successfully!</p>}
    </div>
  );
}
