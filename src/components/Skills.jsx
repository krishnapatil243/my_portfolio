import './Skills.css';
import { FaHtml5, FaCss3Alt, FaPython } from 'react-icons/fa';
import { SiCplusplus, SiLeetcode } from 'react-icons/si';

const Skills = () => {
  const skills = [
    { name: "C++", level: "90%", icon: <SiCplusplus className="skill-icon cplusplus" /> },
    { name: "Data Structures & Algorithms", level: "85%", icon: <SiLeetcode className="skill-icon dsa" /> },
    { name: "Python", level: "80%", icon: <FaPython className="skill-icon python" /> },
    { name: "HTML5", level: "95%", icon: <FaHtml5 className="skill-icon html" /> },
    { name: "CSS3", level: "90%", icon: <FaCss3Alt className="skill-icon css" /> },
  ];

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        
        <div className="skills-container glass-container">
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-card">
                {skill.icon}
                <div className="skill-info">
                  <h3 className="skill-name">{skill.name}</h3>
                  <div className="progress-bar">
                    <div 
                      className="progress gradient-bg" 
                      style={{ width: skill.level }}
                    ></div>
                  </div>
                </div>
                <span className="skill-percent">{skill.level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
