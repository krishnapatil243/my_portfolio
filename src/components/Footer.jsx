import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content container">
        <div className="footer-logo">
          <h2 className="gradient-text">Krishna.</h2>
          <p>Data Scientist</p>
        </div>
        
        <div className="footer-social">
          <a href="https://github.com/krishnapatil243" target="_blank" rel="noreferrer" className="social-icon"><FaGithub /></a>
          <a href="#" className="social-icon"><FaLinkedin /></a>
          <a href="#" className="social-icon"><FaTwitter /></a>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Krishna. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
