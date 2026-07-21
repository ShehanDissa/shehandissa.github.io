import { useState } from 'react';
import { projects } from '../data/projects';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Selected Projects</h2>
        <p style={{ textAlign: 'center', maxWidth: '600px', margin: '1rem auto 3rem' }}>
          Explore key design case-studies demonstrating user research, layout prototyping, and responsive React implementations.
        </p>

        <div className="grid-3">
          {projects.map((project) => (
            <div key={project.id} className="card project-card">
              <div 
                className="project-card-header" 
                style={{ background: project.accentColor }}
              >
                <span className="project-badge">{project.role}</span>
              </div>
              <div className="project-card-content">
                <h3>{project.title}</h3>
                <p className="project-focus">{project.focus}</p>
                <div className="project-tools-list">
                  {project.tools.map((tool) => (
                    <span key={tool} className="tool-pill">{tool}</span>
                  ))}
                </div>
                <button 
                  className="btn btn-secondary project-view-btn"
                  onClick={() => setSelectedProject(project)}
                >
                  View Design Case Study
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Design Process Detail Modal Overlay */}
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

              <div 
                className="modal-banner"
                style={{ background: selectedProject.accentColor }}
              >
                <h2>{selectedProject.title}</h2>
                <span className="modal-role-badge">{selectedProject.role}</span>
              </div>

              <div className="modal-body">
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
                </div>

                <div className="modal-main-content">
                  <section className="case-study-section">
                    <h4>The Problem</h4>
                    <p>{selectedProject.problem}</p>
                  </section>

                  <section className="case-study-section">
                    <h4>The Solution</h4>
                    <p>{selectedProject.solution}</p>
                  </section>

                  <section className="case-study-section">
                    <h4>Design Process</h4>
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
