import { useState } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt
} from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setSubmitted(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log(formData);

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  }

  return (
    <section className="contact-section">

      <h1>Contact Us</h1>

      <p className="contact-text">
        Have a project in mind? Get in touch with our team.
      </p>

      <div className="contact-container">

        {/* Contact Information */}
        <div className="contact-info">

          <div className="contact-card">
            <FaEnvelope />
            <h3>Email</h3>
            <p>info@techsoft.com</p>
          </div>

          <div className="contact-card">
            <FaPhone />
            <h3>Phone</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="contact-card">
            <FaMapMarkerAlt />
            <h3>Location</h3>
            <p>India</p>
          </div>

        </div>

        {/* Contact Form */}
        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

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
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            rows="6"
            required
          />

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

      {submitted && (
        <h3 className="success">
          Thank you! Your message has been sent.
        </h3>
      )}

    </section>
  );
}

export default Contact;