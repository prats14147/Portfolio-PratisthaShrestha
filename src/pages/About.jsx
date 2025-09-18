import React from "react";
import "../App.css";

function About() {
  return (
    <div className="about-page">
      <div className="about-container">
        {/* Left Image */}
        <div className="about-image">
          <img src="/prats.jpg" alt="Pratistha Shrestha" />
        </div>

        {/* Right Content */}
        <div className="about-content">
          <h2>About Me</h2>
          <p>
            Hi, I’m Pratistha Shrestha. I’m passionate about technology, design,
            and building impactful projects. I love creating visually appealing
            interfaces and solving real-world problems with innovative solutions.
          </p>

          <a
            href="/Pratistha-Shrestha-FlowCV-Resume-20250404.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            See Resume
          </a>

          {/* Experience & Skills Section */}
          <div className="experience-skills">
            <section id="experience">
            <div className="experience">
              <h3>Experience</h3>
              <div className="timeline">
                <div className="timeline-item">
                  <span className="timeline-year">2023-2024</span>
                  <p>Project handling</p>
                </div>
                <div className="timeline-item">
                  <span className="timeline-year">2024-2025</span>
                  <p>Front-End Developer </p>
                </div>
                <div className="timeline-item">
                  <span className="timeline-year">2025-Present</span>
                  <p> UI/UX Designer and Frontend developer</p>
                </div>
              </div>
            </div>
            </section>
            <section id="skills">

            <div className="skills">
              <h3>Skills</h3>
              <div className="skill-bar">
                <p>React</p>
                <div className="bar">
                  <div className="fill" style={{ width: "45%" }}></div>
                </div>
              </div>
              <div className="skill-bar">
                <p>JavaScript</p>
                <div className="bar">
                  <div className="fill" style={{ width: "50%" }}></div>
                </div>
              </div>
              <div className="skill-bar">
                <p>CSS</p>
                <div className="bar">
                  <div className="fill" style={{ width: "70%" }}></div>
                </div>
              </div>
              <div className="skill-bar">
                <p>UI/UX Design</p>
                <div className="bar">
                  <div className="fill" style={{ width: "75%" }}></div>
                </div>
              </div>
            </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
