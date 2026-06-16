import { useState, useEffect } from 'react';
import { FaGithub, FaExternalLinkAlt, FaChartBar } from 'react-icons/fa';
import { projectsData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import '../styles/components/Projects.css';

export default function Projects() {
  const [projects, setProjects] = useState(projectsData);
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.05 });

  // Try to fetch from API, fall back to local data
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch('/api/get-projects');
        if (res.ok) {
          const data = await res.json();
          if (data && data.length > 0) {
            setProjects(data);
          }
        }
      } catch {
        // Silently fall back to local data
      }
    };
    fetchProjects();
  }, []);

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Projects that showcase my skills and passion for learning
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid" ref={sectionRef}>
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`project-card ${isRevealed ? 'reveal revealed' : 'reveal'}`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <div className="project-image-wrapper">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                    loading="lazy"
                  />
                ) : (
                  <div className="project-image-placeholder">
                    <FaChartBar size={48} />
                    <span>{project.category}</span>
                  </div>
                )}
                <div className="project-overlay">
                  <div className="project-overlay-links">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-overlay-link"
                        aria-label={`${project.title} source code`}
                      >
                        <FaGithub /> Code
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-overlay-link"
                        aria-label={`${project.title} live demo`}
                      >
                        <FaExternalLinkAlt /> Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="project-info">
                <span className="project-category">{project.category}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
