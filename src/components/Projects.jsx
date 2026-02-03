import React from "react";
//import VermaSpiceiImg from '../images/VermaSpicie.png';

function Projects() {
  const projects = [
    {
      title: "Betting Service Platform",
      techStack: "Java, MySQL, Spring Boot, Hibernate, REST API, Microservices, Kafka, Docker",
      description:
        "Designed and developed a scalable microservices-based Betting Platform that supports secure bet placement, game outcome resolution, and real-time analytics using Java, Spring Boot, and REST APIs. Implemented RESTful APIs for placing bets, validating users, and resolving game outcomes, integrated with third-party service like Wallet and Game Engine using RestTemplate. Integrated Apache Kafka for asynchronous event-driven communication and used Docker to containerize microservices for real-time processing and consistent deployment.",
      githubLink: "https://github.com/DhananjayKumar20/Betting_Service_Platform",
    },
    {
      title: "Split and Steal Game Platform",
      techStack: "Java, MySQL, Spring Boot, Hibernate, REST API, Microservices, Docker",
      description:
        "Designed and developed a modular, microservices-based game platform using Java, Spring Boot, enabling real-time multiplayer game sessions, decision collection, and outcome resolution via RESTful APIs. Implemented a microservices architecture with independent services for game logic, session management, and player interactions, integrated with third-party service like (Wallet Service, Media Service) using RestTemplate. Integrated MySQL with Spring Data JPA for persistent session and decision data storage, and containerized the entire platform using Docker for consistent, scalable deployments.",
      githubLink: "https://github.com/DhananjayKumar20/Split-and-Steal-Game-Platform",
    },
    {
      title: "Customer Relationship Management System",
      techStack: "Java, Spring boot, Hibernate MySQL, Rest-API",
      description:
        "I developed a CRM System to help businesses manage their customers, contacts, and interactions efficiently. The application is built using Java, Spring Boot, Hibernate, and MySQL, ensuring secure data handling and smooth business workflows. The system includes features like customer onboarding, contact management, tracking interactions, lead management, and reporting dashboards. It allows admins to add, update, or track customer details in real time. This project highlights my expertise in backend development, database design, and building scalable enterprise-grade applications.",
      githubLink: "https://github.com/DhananjayKumar20/Customer-Realationship-Management-System",
    },
    // Add more projects here
  ];

  return (
    <div className="container">
      <h2 className="section-title fade-in delay-100">
        My <span className="highlight-yellow">Projects</span>
      </h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`project-card slide-in-up delay-${200 + index * 100}`}
          >
            <div className="project-content">
              <h3>{project.title}</h3>
              <p className="project-tech-stack">{project.techStack}</p>
              <p className="project-description">{project.description}</p>
              <div className="project-buttons">
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    View Live
                  </a>
                )}
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
