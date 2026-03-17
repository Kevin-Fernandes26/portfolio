import { useState } from "react";

function Booking() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.date || !form.time) {
      setError("All fields are required");
      setSuccess("");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setError("Invalid email");
      setSuccess("");
      return;
    }

    setError("");
    setSuccess("Appointment booked successfully!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Booking Form</h2>

      <input name="name" placeholder="Full Name" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="phone" placeholder="Phone Number" onChange={handleChange} />

      <input type="date" name="date" onChange={handleChange} />
      <input type="time" name="time" onChange={handleChange} />

      <button type="submit">Book</button>

      <p style={{ color: "red" }}>{error}</p>
      <p style={{ color: "green" }}>{success}</p>
    </form>
  );
}

export default Booking;