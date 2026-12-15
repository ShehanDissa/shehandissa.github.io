const experiences = [
  {
    role: 'Trainee Software Engineer',
    company: 'Informatics International Limited',
    period: 'Feb 2024 — Present',
    description: 'Working across frontend development and UI/UX engineering with product designers and development teams.',
    bullets: [
      'Build responsive web applications with React.js and SCSS.',
      'Prototype dashboard experiences in Figma and translate designs into reusable components.',
      'Create cross-browser layouts and contribute to agile product delivery.',
    ],
  },
  {
    role: 'BSc (Hons) Computer Science',
    company: 'Informatics Institute of Technology · Sri Lanka',
    period: '2023 — Present',
    description: 'Studying software engineering, algorithms, databases, and object-oriented programming through coursework and practical projects.',
    bullets: [
      'Built multithreaded transaction simulations and a currency conversion dashboard.',
      'Active member of the IEEE Student Branch and Rotaract Club at IIT.',
    ],
  },
  {
    role: 'Engineering Technology · G.C.E. A/L',
    company: "St. Anthony's College · Kandy, Sri Lanka",
    period: '2008 — 2021',
    description: 'Completed secondary education with a focus on engineering technology, mathematics, and science.',
    bullets: [
      'Awarded President Scout in 2021, the highest rank in Sri Lanka Scouting.',
      'Member of the New Inventors Club, Computer Society, and Environmental Society.',
    ],
  },
];

const Experience = () => (
  <section id="experience" className="page-section resume-section">
    <div className="section-heading section-heading-row">
      <div>
        <p className="eyebrow"><span className="section-index">02</span> Experience & education</p>
        <h2>Résumé</h2>
      </div>
      <button className="text-link print-link" type="button" onClick={() => window.print()}>
        Print / save CV <span aria-hidden="true">↗</span>
      </button>
    </div>

    <div className="resume-list">
      {experiences.map((item) => (
        <article className="resume-entry" key={item.role}>
          <p className="resume-period">{item.period}</p>
          <div className="resume-details">
            <div className="resume-title-row">
              <div>
                <h3>{item.role}</h3>
                <p className="resume-company">{item.company}</p>
              </div>
              <span className="resume-marker" aria-hidden="true">↗</span>
            </div>
            <p className="resume-description">{item.description}</p>
            <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Experience;
