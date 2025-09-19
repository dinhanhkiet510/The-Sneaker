import React, { useState } from "react";
import "./contact.css";
import axios from "axios";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState(""); 
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert("Vui lòng điền đầy đủ thông tin!");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5001/contact", {
        name,
        email,
        message,
      });

      if (res.data.success) {
        alert(res.data.message);
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      } else {
        alert("Gửi thất bại: " + res.data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Có lỗi xảy ra khi gửi liên hệ");
    }
  };

  return (
    <div className="contact-container">
      <div className="contact-info">
        <h2 className="contact-title">📍 Contact Us</h2>
        <p><i className="fa-solid fa-route"></i> 6 Bùi Thị Xuân, Phường 2, Quận Tân Bình</p>
        <p><i className="fa-solid fa-phone"></i> 0973 154 127</p>
        <p><i className="fa-solid fa-envelope"></i> dinhanhkiet510@gmail.com</p>
      </div>

      <div className="contact-form-section">
        <h2 className="form-title">Send Us a Message</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            className="input-field"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="E-mail"
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="tel"
            placeholder="Phone (Optional)"
            className="input-field"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <textarea
            className="textarea"
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>
          <button type="submit" className="submit-btn">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
