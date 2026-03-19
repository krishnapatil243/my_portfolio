import './Projects.css';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce application with dynamic product routing, cart management, and secure payment integration.",
      tech: ["React", "CSS3", "Node.js", "MongoDB"],
      github: "https://github.com/krishnapatil243",
      demo: "#",
      image: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Interactive task board with drag-and-drop functionality, real-time updates, and user authentication.",
      tech: ["HTML5", "CSS3", "JavaScript", "Firebase"],
      github: "https://github.com/krishnapatil243",
      demo: "#",
      image: "linear-gradient(135deg, #064e3b 0%, #10b981 100%)"
    },
    {
      id: 3,
      title: "Pathfinding Visualizer",
      description: "A tool to visualize classic Algorithms like Dijkstra's & A* applied to grid-based navigation.",
      tech: ["React", "C++", "DSA"],
      github: "https://github.com/krishnapatil243",
      demo: "#",
      image: "linear-gradient(135deg, #4c1d95 0%, #8b5cf6 100%)"
    }
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        
        <div className="projects-grid grid-2">
          {projects.map((project) => (
            <div key={project.id} className="project-card card">
              <div 
                className="project-image" 
                style={{ background: project.image }}
              ></div>
              <div className="project-content">
                <h3 className="project-title gradient-text">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer" className="project-link">
                    <FaGithub /> Code
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="project-link">
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
