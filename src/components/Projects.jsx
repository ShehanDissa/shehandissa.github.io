import { useState } from 'react';
import { projects } from '../data/projects';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const filterOptions = ['All', 'UI/UX Design', 'Development'];

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'UI/UX Design') {
      return project.category.includes('UI/UX');
    }
    if (activeFilter === 'Development') {
      return project.category.includes('Development') || project.category.includes('Full-Stack');
    }
    return true;
  });

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p style={{ textAlign: 'center', maxWidth: '650px', margin: '1rem auto 2rem' }}>
          Explore design case-studies and software engineering projects featuring interactive prototypes, full-stack implementations, and live source repositories.
        </p>

        {/* Filter Navigation Tabs */}
        <div className="project-filter-tabs">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid-3">
          {filteredProjects.map((project) => (
            <div key={project.id} className="card project-card">
              {/* Project Image Preview Banner */}
              <div className="project-card-image-wrap">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="project-card-image"
                  loading="lazy"
                />
                <div 
                  className="project-card-overlay" 
                  style={{ background: `linear-gradient(to top, rgba(11, 12, 16, 0.95), transparent)` }}
                />
                <span className="project-badge">{project.category}</span>
              </div>

              <div className="project-card-content">
                <h3>{project.title}</h3>
                <p className="project-focus">{project.focus}</p>

                <div className="project-tools-list">
                  {project.tools.map((tool) => (
                    <span key={tool} className="tool-pill">{tool}</span>
                  ))}
                </div>

                {/* Card Action Buttons Row */}
                <div className="project-card-actions">
                  <button 
                    className="btn btn-primary project-view-btn"
                    onClick={() => setSelectedProject(project)}
                  >
                    <span>View Case Study</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>

                  <div className="project-quick-links">
                    {project.figmaLink && (
                      <a 
                        href={project.figmaLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="quick-link-btn figma"
                        title="View Figma Design"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
                          <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
                          <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
                          <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
                          <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
                        </svg>
                      </a>
                    )}

                    {project.githubLink && (
                      <a 
                        href={project.githubLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="quick-link-btn github"
                        title="View GitHub Code"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                          <path d="M9 18c-4.51 2-5-2-7-2" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Case Study Modal Overlay */}
        {selectedProject && (
          <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
            <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
              <button 
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>

              {/* Modal Banner Header */}
              <div 
                className="modal-banner"
                style={{ background: selectedProject.accentColor }}
              >
                <span className="modal-category-tag">{selectedProject.category}</span>
                <h2>{selectedProject.title}</h2>
                <span className="modal-role-badge">{selectedProject.role}</span>
              </div>

              {/* Modal Body */}
              <div className="modal-body">
                {/* Left Sidebar */}
                <div className="modal-sidebar">
                  <div className="meta-group">
                    <h5>Role Focus</h5>
                    <p>{selectedProject.role}</p>
                  </div>

                  <div className="meta-group">
                    <h5>Technologies & Tools</h5>
                    <div className="project-tools-list" style={{ marginTop: '0.5rem' }}>
                      {selectedProject.tools.map((tool) => (
                        <span key={tool} className="tool-pill">{tool}</span>
                      ))}
                    </div>
                  </div>

                  {/* External Links Section in Sidebar */}
                  <div className="meta-group modal-sidebar-links">
                    <h5>Project Links</h5>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.75rem' }}>
                      {selectedProject.figmaLink && (
                        <a 
                          href={selectedProject.figmaLink} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="btn btn-figma-modal"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
                            <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
                            <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
                            <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
                            <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
                          </svg>
                          <span>Open Figma Design</span>
                        </a>
                      )}

                      {selectedProject.githubLink && (
                        <a 
                          href={selectedProject.githubLink} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="btn btn-github-modal"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                            <path d="M9 18c-4.51 2-5-2-7-2" />
                          </svg>
                          <span>GitHub Repository</span>
                        </a>
                      )}

                      {selectedProject.githubBackendLink && (
                        <a 
                          href={selectedProject.githubBackendLink} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="btn btn-github-modal secondary"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                            <path d="M9 18c-4.51 2-5-2-7-2" />
                          </svg>
                          <span>GitHub Backend Repo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="modal-main-content">
                  {/* High Quality Preview Screenshot Container */}
                  <div className="modal-preview-img-container">
                    <img 
                      src={selectedProject.image} 
                      alt={selectedProject.title} 
                      className="modal-preview-img"
                    />
                  </div>

                  <section className="case-study-section">
                    <h4>The Problem</h4>
                    <p>{selectedProject.problem}</p>
                  </section>

                  <section className="case-study-section">
                    <h4>The Solution</h4>
                    <p>{selectedProject.solution}</p>
                  </section>

                  <section className="case-study-section">
                    <h4>Design & Development Process</h4>
                    <div className="process-steps">
                      {selectedProject.process.map((pStep, index) => (
                        <div key={index} className="process-step-item">
                          <h5>{pStep.step}</h5>
                          <p>{pStep.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="case-study-section">
                    <h4>Final Outcome</h4>
                    <p className="outcome-text" style={{ borderLeft: `3px solid ${selectedProject.brandColor}` }}>
                      {selectedProject.outcome}
                    </p>
                  </section>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
