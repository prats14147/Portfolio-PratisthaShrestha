import React from "react";
import "../App.css";

function Projects() {
  // List of projects
  const projects = [
    {
      title: "Kaushalya",
      description: "Website for skill development with approved certification",
      image: "/logo for kaushalya.png", // place image in public/projects/
      github: "https://github.com/prats14147/Kaushalya.git",
    },
    {
      title: "Cookify",
      description: "Recipe chatbot using Django and NLP.",
      image: "/cookifyimg.png",
      github: "https://github.com/prats14147/chatbotttttt.git",
    },
    {
      className: "project-card",
      title: "Customer Segmentation",
      description: "Data analysis with clustering algorithms.",
      image: "/customer.png",
      googlecolab: "https://colab.research.google.com/drive/1TKP5HqYxneDlLezUJgulz0ZUARM2XwRE?usp=sharing",
      // github: "https://colab.research.google.com/drive/1TKP5HqYxneDlLezUJgulz0ZUARM2XwRE?usp=sharing",
    },
  ];

  return (
    <div className="projects-page">
      <h2 style={{ textAlign: "center", marginBottom: "30px", color: "orange" }}>
        My Projects
      </h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img
              src={project.image}
              alt={project.title}
              className="project-img"
            />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              View on GitHub
            </a>
            <a 
              href={project.googlecolab}
              target="_blank"
              rel="noopener noreferrer"
              className="btn" 
            >
              View on Google Colab
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
