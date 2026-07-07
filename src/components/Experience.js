import React from 'react';

function Experience() {
  const experiences = [
    {
      title: 'Java Developer',
      company: 'Retax Infotech Pvt. Ltd',
      duration: 'September 2025 – Present',
      location: 'Remote',
      description: [
        'Developed a Zoho-type Cloud ERP Accounting Platform for school/education management using Java, Spring Boot, Hibernate, and MySQL, covering student management, invoicing, advance payments, refunds, payment receipts, user management, and expense management with a scalable multi-tenant architecture.',
        'Designed a dynamic print/receipt generation system enabling automatic invoice payment receipts and advance payment receipts, improving document accuracy and reducing manual effort.',
        'Implemented Redis caching to reduce database load, and integrated Apache Kafka with WebSockets to build an automated WhatsApp notification system alerting students/parents about overdue or pending invoice payments, improving fee collection follow-up.',
        'Engineered secure RESTful APIs implementing advanced GST taxation modules (Interstate/Intrastate, Reverse Charge, TDS/TCS) and enterprise-grade authentication using Spring Security, JWT, and RBAC, along with production-level query optimization and performance tuning to improve system throughput.'
      ],
    },
    {
      title: 'Java Developer',
      company: 'SolSoN Tech Pvt Ltd',
      duration: 'March 2025 - June 2025',
      location: 'Meerut',
      description: [
        'Built and maintained scalable backend modules for a Betting Service Platform using Java, Spring Boot, and MySQL, based on microservices architecture to ensure modularity and ease of deployment.',
        'Built RESTful APIs to integrate third-party services, enhancing cross-platform functionality and reducing system downtime by 20%.',
        'Utilized Apache Kafka for asynchronous message-based communication and Docker to containerize microservices, enhancing system decoupling, real-time processing, and deployment consistency.'
      ],
    },
  ];

  return (
    <div className="container">
      <h2 className="section-title fade-in delay-100">
        Work <span className="highlight-yellow">Experience</span>
      </h2>
      <div className="experience-list">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className={`experience-card slide-in-up delay-${200 + index * 100}`}
          >
            <div className="experience-header">
              <div className="experience-title-company"> {/* New wrapper for title and company */}
                <h3>{exp.title}</h3>
                <p className="experience-company">
                  {exp.company} - {exp.location}
                </p>
              </div>
              <span className="experience-duration">
                {exp.duration}
              </span>
            </div>
            <ul className="experience-description">
              {exp.description.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Experience;