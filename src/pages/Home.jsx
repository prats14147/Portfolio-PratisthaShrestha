import React from "react";
import { Link } from "react-router-dom";  // 👈 import Link
import "../App.css";

function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Hello, I’m <span>Pratistha Shrestha</span></h1>
          <p>
            A passionate <strong>Developer</strong> and <strong>UI/UX Designer</strong> 
            dedicated to building friendly digital experiences for the users.
          </p>
          <div className="hero-buttons">
            <a
              href="/Pratistha-Shrestha-FlowCV-Resume-20250404.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              See Resume
            </a>
            <Link to="/projects" className="btn-outline">
              View Projects
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img src="/prats.jpg" alt="Pratistha Shrestha" />
        </div>
      </section>

      {/* Highlights Section */}
      <section className="highlights">
        <div className="highlight-card">
          <h3> Experience</h3>
          <p>
            1+ years in web development, UI/UX, and project handling.    
            <Link to="/about" className="highlight-link" >Learn More </Link>
          </p>
        </div>
        <div className="highlight-card">
          <h3> Skills</h3>
          <p>
            React, JavaScript, CSS, UI/UX Design, Problem Solving.  
            <Link to="/about" className="highlight-link">See Skills </Link>
          </p>
        </div>
        <div className="highlight-card">
          <h3> Projects</h3>
          <p>
            Created modern websites, apps, and interactive designs.  
            <Link to="/projects" className="highlight-link">View Projects </Link>
          </p>
        </div>
        <div className="highlight-card">
          <h3> Contact</h3>
          <p>
            Let’s work together! <Link to="/contact" className="highlight-link">Reach me here</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;
