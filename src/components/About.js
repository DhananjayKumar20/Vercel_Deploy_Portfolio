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
            I am a motivated and results-driven Java Backend Developer with strong experience in building scalable, secure, and high-performance applications using modern backend technologies. My expertise includes Java, Spring Boot, Microservices Architecture, RESTful APIs, Apache Kafka, WebSockets, Redis, Docker, and relational databases such as MySQL and PostgreSQL. I focus on designing backend systems that are not only functional but also reliable, optimized, and production-ready, capable of handling real-world business workloads at enterprise scale.
          </p>
          <p>
            Currently working as a Java Developer at Retax Infotech Pvt. Ltd., I am building a Zoho-style Cloud ERP Accounting Platform for school and education management — covering student management, invoicing, advance payments, refunds, payment receipts, user management, and expense management, all on a scalable multi-tenant architecture. I designed a dynamic print/receipt generation system for invoice and advance payment receipts, implemented Redis caching to reduce database load, and integrated Apache Kafka with WebSockets to build an automated WhatsApp notification system that alerts students and parents about overdue payments. I've also engineered secure REST APIs for advanced GST taxation modules (Interstate/Intrastate, Reverse Charge, TDS/TCS) using Spring Security, JWT, RBAC, OAuth2, and Keycloak, and carried out production-level query optimization and performance tuning to improve system throughput.
          </p>
          <p>
            Earlier, during my internship at SolSoN Tech, I worked on a microservices-based Betting Service Platform, where I designed and implemented secure REST APIs for bet placement, user validation, and outcome resolution, integrated third-party Wallet and Game Engine services via RestTemplate, used Apache Kafka for asynchronous event-driven processing, and containerized microservices with Docker for scalable, high-concurrency deployment.
          </p>
          <p>
            My work reflects my ability to architect and deliver complete backend solutions from scratch — from database design and API security to caching, messaging systems, and performance optimization. Completed my MCA from MIET. I continuously sharpen my skills in system design, microservices, concurrency, and distributed systems, with the goal of contributing as a Java Backend / Software Engineer to impactful, large-scale products.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
