import './About.css';
import { FaTerminal, FaCode, FaLaptopCode } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-image-container">
            <div className="image-blob">
              <img src="/profile.jpg" alt="Krishna" className="profile-img" />
            </div>
          </div>
          <div className="about-text glass-container">
            <p>
              Hello! My name is <strong>Krishna</strong>. I am an enthusiastic Data Scientist with a strong proficiency in modern web technologies and core computer science principles. My journey in tech started with a deep curiosity about how things work under the hood, leading me to master algorithms and data structures alongside front-end aesthetics.
            </p>
            <p>
              I believe in building applications that not only provide robust functional utility but also deliver an exceptional user experience visually. My tech stack allows me to navigate seamlessly between crafting elegant UI/UX and designing efficient server-side logic.
            </p>
            <div className="about-stats grid-3">
              <div className="stat-box">
                <FaCode className="stat-icon" />
                <h3>Problem Solver</h3>
                <p>Strong DSA fundamentals</p>
              </div>
              <div className="stat-box">
                <FaLaptopCode className="stat-icon" />
                <h3>Full Stack</h3>
                <p>End-to-end development</p>
              </div>
              <div className="stat-box">
                <FaTerminal className="stat-icon" />
                <h3>Clean Code</h3>
                <p>Maintainable architecture</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
