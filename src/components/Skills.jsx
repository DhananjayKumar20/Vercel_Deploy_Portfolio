import React from 'react';

function Skills() {
  const skills = {
    Programming: [
      { name: 'Java', icon: '/images/netcoreNew.png' },
      { name: 'SQL', icon: '/images/mysql.jpg' },
      { name: 'Basic JavaScript', icon: '/images/Javascript.jpg' },
      { name: 'Basic Dot net', icon: '/images/dotnet.png' },
    ],
    Frontend: [
      { name: 'Basic React Js', icon: '/images/reactjs.jpg' },
      { name: 'HTML5', icon: '/images/html.jpg' },
      { name: 'CSS3', icon: '/images/css3.jpg' },
      { name: 'Bootstrap', icon: '/images/bootstrap.jpg' },
    ],
    Backend: [
      { name: 'Spring Boot', icon: '/images/netcoreNew.png' },
      { name: 'Hibernate', icon: '/images/netcoreNew.png' },
      { name: 'Spring Data JPA', icon: '/images/netcoreNew.png' },
      { name: 'Spring Security', icon: '/images/netcoreNew.png' },
      { name: 'OAuth2', icon: '/images/netcoreNew.png' },
      { name: 'Keycloak', icon: '/images/netcoreNew.png' },
      { name: 'REST APIs', icon: '/images/netcoreNew.png' },
    ],
    Databases: [
      { name: 'MongoDB', icon: '/images/mongodb.png' },
      { name: 'MySQL', icon: '/images/mysql.jpg' },
      { name: 'PostgreSQL', icon: '/images/mysql.jpg' },
    ],
    'Architecture & Version Control': [
      { name: 'Microservices', icon: '/images/netcoreNew.png' },
      { name: 'Kafka', icon: '/images/netcoreNew.png' },
      { name: 'WebSockets', icon: '/images/netcoreNew.png' },
      { name: 'Redis', icon: '/images/netcoreNew.png' },
      { name: 'Docker', icon: '/images/netcoreNew.png' },
      { name: 'CI/CD Pipelines', icon: '/images/netcoreNew.png' },
      { name: 'Agile (Scrum)', icon: '/images/netcoreNew.png' },
      { name: 'Maven', icon: '/images/netcoreNew.png' },
      { name: 'Gradle', icon: '/images/netcoreNew.png' },
      { name: 'RestTemplate', icon: '/images/netcoreNew.png' },
      { name: 'JUnit', icon: '/images/netcoreNew.png' },
      { name: 'Mockito', icon: '/images/netcoreNew.png' },
      { name: 'Git', icon: '/images/netcoreNew.png' },
      { name: 'GitHub', icon: '/images/netcoreNew.png' },
    ],
    'Developer Tools': [
      { name: 'VS Code', icon: '/images/netcoreNew.png' },
      { name: 'IntelliJ IDEA', icon: '/images/netcoreNew.png' },
      { name: 'Eclipse', icon: '/images/netcoreNew.png' },
      { name: 'Postman', icon: '/images/netcoreNew.png' },
    ],
  };

  return (
    <div className="container">
      <h2 className="section-title fade-in delay-100">
        My <span className="highlight-yellow">Skills</span>
      </h2>
      <div className="skills-grid">
        {Object.entries(skills).map(([category, items], index) => (
          <div
            key={category}
            className={`skill-card slide-in-up delay-${200 + index * 100}`} // Add staggered animation
          >
            <h3>{category}</h3>
            <ul>
              {items.map((item, i) => (
                <li key={i} className="skill-item"> {/* Add a class for styling */}
                  {item.icon && (
                    <img
                      src={process.env.PUBLIC_URL + item.icon}
                      alt={item.name}
                      className="skill-icon" // Class for the icon image
                    />
                  )}
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
