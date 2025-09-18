import React, { useState } from "react";
import "../App.css";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    let data = { name, email, message };
    console.log("Form submitted:", data);
    setSubmitted(true);

    // reset form
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="contact-page">
      <h2> Contact Me</h2>
      <p>
        Have a question or want to collaborate? Fill out the form below and
        I’ll get back to you!
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Your Name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="your@email.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            rows="4"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            placeholder="Write your message here..."
          ></textarea>
        </div>

        <button type="submit" className="btn">
          Send Message
        </button>
      </form>

      {submitted && <p className="success"> Thanks! Your message has been sent.</p>}

      <div className="contact-details">
        <h3>Other Ways to Reach Me</h3>
        <p>Email: pratisthastha14147@gmail.com</p>
        <p>
          LinkedIn:{" "}
          <a href="https://www.linkedin.com/in/-shresthapratistha" target="_blank" rel="noopener noreferrer">
            linkedin.com/in/-shresthapratistha
          </a>
        </p>
        <p>
          GitHub:{" "}
          <a href="https://github.com/prats14147" target="_blank" rel="noopener noreferrer">
            github.com/prats14147
          </a>
        </p>
      </div>
    </div>
  );
}

export default Contact;
