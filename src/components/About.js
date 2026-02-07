import React from 'react';

function About() {
  return (
    <div className="container">
      <h2 className="section-title fade-in delay-100">
        About <span className="highlight-yellow">Me</span>
      </h2>
      <div className="about-content">
        <div className="about-image-container fade-in delay-300">
          <img
            src={process.env.PUBLIC_URL + "/images/profiledhananjay.png"}
            alt="Dhananjay Kumar"
            className="about-image"
          />
        </div>
        <div className="about-text slide-in-up delay-500">
          <p>
            I am a motivated and results-driven Java Backend Developer with strong experience in building scalable, secure, and high-performance applications using modern backend technologies. My expertise includes Java, Spring Boot, Microservices Architecture, RESTful APIs, Apache Kafka, Docker, and relational databases such as MySQL and PostgreSQL. I focus on designing backend systems that are not only functional but also reliable, optimized, and production-ready, capable of handling real-world business workloads.
          </p>
          <p>
            Through my internships at Retax Infotech Pvt Ltd and SolSoN Tech Pvt Ltd, I worked on enterprise-level platforms including a Zoho-style Cloud Accounting System and a microservices-based Betting Service Platform. I designed and implemented secure REST APIs, optimized database workflows, and built multi-tenant architectures for performance and scalability. I also implemented advanced features like GST taxation (Interstate/Intrastate, Reverse Charge, TDS/TCS) and security mechanisms using Spring Security, JWT, RBAC, OAuth2, and Keycloak, ensuring compliance, authentication, and system stability.
          </p>
          <p>
            My projects reflect my ability to architect and deliver complete backend solutions from scratch. In the Betting Service Platform, I integrated third-party services such as Wallet and Game Engine, used Apache Kafka for event-driven processing, and containerized microservices with Docker for scalable deployment. In the Split and Steal Game Platform, I built multiplayer session management, decision collection, outcome resolution, and persistent storage using Spring Data JPA. Currently pursuing my MCA at MIET, I continuously sharpen my skills in system design, microservices, concurrency, and distributed systems, with the goal of contributing as a Java Backend / Software Engineer to impactful, large-scale products.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
