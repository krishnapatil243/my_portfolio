import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  return (
    <section id="home" className="home-section">
      <div className="home-content container">
        <div className="home-text">
          <p className="greeting">Hello, world! I am</p>
          <h1 className="name">
            <span className="gradient-text">Krishna.</span>
          </h1>
          <h2 className="title">Data Scientist</h2>
          <p className="description">
            I craft data-driven, intelligent solutions that transform raw data into meaningful insights. With a strong foundation in statistics, machine learning, and problem-solving, I turn complex data into actionable decisions—from data collection to model deployment.
          </p>
          
          <div className="home-actions">
            <Link to="projects" smooth={true} duration={500} offset={-50} className="btn btn-primary">
              View Work
            </Link>
            <Link to="contact" smooth={true} duration={500} offset={-50} className="btn btn-outline">
              Contact Me
            </Link>
          </div>

          <div className="home-socials">
            <a href="https://github.com/krishnapatil243" target="_blank" rel="noreferrer" className="social-icon">
              <FaGithub />
            </a>
            <a href="#" target="_blank" rel="noreferrer" className="social-icon">
              <FaLinkedin />
            </a>
          </div>
        </div>

        <div className="home-image-container">
          <div className="image-blob">
            <img src="/profile.jpg" alt="Krishna" className="profile-img" />
          </div>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="glow glow-1"></div>
      <div className="glow glow-2"></div>
    </section>
  );
};

export default Home;
