import { useState } from "react";
import API from "../Utils/API"; // Ensure this points to your Axios instance
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState(""); // Success / error message

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(""); // Clear previous messages
    try {
      const res = await API.post("/api/contact", formData); // backend endpoint
      setStatus(res.data.message);
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      console.error("Error sending message:", error);
      setStatus(error.response?.data?.message || "Error sending message. Try again!");
    }
  };

  return (
    <div className="contact-page">
      <h1>Contact Us</h1>
      <p>Email: info@firewolffitness.com</p>
      <p>Phone: +91 98765 43210</p>
      <p>Address: FireWolf Fitness Center, New Delhi, India</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          placeholder="Your Phone"
          value={formData.phone}
          onChange={handleChange}
        />
        <textarea
          name="message"
          placeholder="Message"
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>
        <button type="submit">Send Message</button>
      </form>

      {status && <p className="contact-status">{status}</p>}
    </div>
  );
};

export default Contact;
