import './Education.css';
import { FaGraduationCap } from 'react-icons/fa';

const Education = () => {
  const educationData = [
    {
      id: 1,
      degree: "Computer Science & Engineering",
      institution: "Lovely Professional University",
      duration: "2023 - 2027",
      description: "Focused on core programming principles, Data Structures & Algorithms, and modern web application development. Consistently ranked high in practical programming projects."
    },
    // Add more items here if necessary
  ];

  return (
    <section id="education" className="section education-section">
      <div className="container">
        <h2 className="section-title">Education</h2>
        
        <div className="timeline">
          {educationData.map((item) => (
            <div key={item.id} className="timeline-item">
              <div className="timeline-dot">
                <FaGraduationCap />
              </div>
              <div className="timeline-content glass-container">
                <h3 className="degree gradient-text">{item.degree}</h3>
                <h4 className="institution">{item.institution}</h4>
                <div className="duration">
                  <span>{item.duration}</span>
                </div>
                <p className="edu-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
