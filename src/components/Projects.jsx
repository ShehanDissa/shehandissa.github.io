import { useEffect, useState } from 'react';
import { projects } from '../data/projects';

const filters = ['All work', 'UI/UX design', 'Development'];

const ProjectLinks = ({ project }) => (
  <div className="project-links">
    {project.figmaLink && <a href={project.figmaLink} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>Figma <span aria-hidden="true">↗</span></a>}
    {project.githubLink && <a href={project.githubLink} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>GitHub <span aria-hidden="true">↗</span></a>}
  </div>
);

const ProjectDialog = ({ project, onClose }) => {
  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('dialog-open');
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('dialog-open');
    };
  }, [onClose]);

  return (
    <div className="project-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <article className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close case study">×</button>
        <div className="dialog-image"><img src={project.image} alt={`${project.title} preview`} /></div>
        <div className="dialog-content">
          <p className="eyebrow">Case study <span>·</span> {project.category}</p>
          <h2 id="dialog-title">{project.title}</h2>
          <p className="dialog-focus">{project.focus}</p>
          <div className="dialog-tags">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>

          <div className="dialog-copy-grid">
            <section><h3>The challenge</h3><p>{project.problem}</p></section>
            <section><h3>The approach</h3><p>{project.solution}</p></section>
          </div>

          <section className="dialog-process">
            <h3>Process</h3>
            <ol>{project.process.map((step) => <li key={step.step}><strong>{step.step}</strong><p>{step.description}</p></li>)}</ol>
          </section>
          <section className="dialog-outcome"><h3>Outcome</h3><p>{project.outcome}</p></section>

          <div className="dialog-actions">
            <ProjectLinks project={project} />
            {project.githubBackendLink && <a href={project.githubBackendLink} target="_blank" rel="noreferrer">Backend repository <span aria-hidden="true">↗</span></a>}
          </div>
        </div>
      </article>
    </div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All work');

  const visibleProjects = projects.filter((project) => {
    if (activeFilter === 'UI/UX design') return project.category.includes('UI/UX');
    if (activeFilter === 'Development') return project.category.includes('Development') || project.category.includes('Full-Stack');
    return true;
  });

  return (
    <section id="projects" className="page-section projects-section">
      <div className="section-heading section-heading-row">
        <div>
          <p className="eyebrow"><span className="section-index">03</span> Selected projects</p>
          <h2>Ideas into experiences.</h2>
        </div>
        <p className="section-aside">A mix of product design, frontend craft, and small details that make software feel right.</p>
      </div>

      <div className="project-filters" aria-label="Filter projects">
        {filters.map((filter) => (
          <button key={filter} type="button" className={activeFilter === filter ? 'is-active' : ''} aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>
            {filter}<span>{filter === 'All work' ? projects.length.toString().padStart(2, '0') : ''}</span>
          </button>
        ))}
      </div>

      <div className="project-list">
        {visibleProjects.map((project) => (
          <article className="project-row" key={project.id}>
            <span className="project-row-index">{String(projects.indexOf(project) + 1).padStart(2, '0')}</span>
            <button className="project-preview" type="button" onClick={() => setSelectedProject(project)} aria-label={`Open ${project.title} case study`}>
              <img src={project.image} alt="" loading="lazy" />
            </button>
            <div className="project-row-copy">
              <p className="project-category">{project.category}</p>
              <button className="project-title-button" type="button" onClick={() => setSelectedProject(project)}>{project.title}<span aria-hidden="true">↗</span></button>
              <p className="project-focus">{project.focus}</p>
              <div className="project-tools">{project.tools.slice(0, 4).map((tool) => <span key={tool}>{tool}</span>)}</div>
            </div>
            <div className="project-row-end">
              <ProjectLinks project={project} />
              <button className="open-project" type="button" onClick={() => setSelectedProject(project)}>View case study <span aria-hidden="true">↗</span></button>
            </div>
          </article>
        ))}
      </div>

      {selectedProject && <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
};

export default Projects;
