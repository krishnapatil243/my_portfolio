import './Resume.css';
import { FaFileDownload } from 'react-icons/fa';

const Resume = () => {
  return (
    <section id="resume" className="section resume-section">
      <div className="container text-center">
        <div className="resume-content glass-container">
          <h2 className="gradient-text">Interested in my full profile?</h2>
          <p>Download my resume to see detailed information about my experience, education, and skills.</p>
          <div className="resume-image-wrapper">
            <img src="/resume.png" alt="Krishna Hambarde Resume" className="resume-preview-img" />
          </div>
          <a href="/resume.png" className="btn btn-primary resume-btn" download="Krishna_Hambarde_Resume.png">
            <FaFileDownload /> Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Resume;
