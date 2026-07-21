
const Experience = () => {
  const experiences = [
    {
      role: 'Trainee Software Engineer',
      company: 'Informatics International Limited',
      period: 'Feb 2024 - Present',
      description: 'Specializing in frontend development and UI/UX engineering. Collaborating with design and developer teams to design user-friendly modules and build client web solutions.',
      bullets: [
        'Developed responsive, pixel-perfect frontend web applications using React.js and SCSS.',
        'Prototyped interactive dashboard systems in Figma and converted designs into component code.',
        'Created cross-browser compatible layouts and participated in agile sprint standups.'
      ]
    },
    {
      role: 'BSc (Hons) in Computer Science (UG)',
      company: 'Informatics Institute of Technology (IIT) Sri Lanka',
      period: '2023 - Present',
      description: 'Acquiring deep knowledge in software engineering, algorithms, database designs, and object-oriented programming. Engaging in active research and software design coursework.',
      bullets: [
        'Developed multithreaded transaction simulations and currency conversion dashboards.',
        'Active member of the IEEE Student Branch and Rotaract Club - IIT.',
        'Volunteered for tech community activities and student coding projects.'
      ]
    },
    {
      role: 'Engineering Technology (G.C.E. A/L)',
      company: "St. Anthony's College, Kandy, Sri Lanka",
      period: '2008 - 2021',
      description: 'Completed secondary schooling with a focus on engineering technology foundations, mathematics, and science principles.',
      bullets: [
        'Awarded President Scout (2021) - the highest rank in Sri Lanka Scouting.',
        'Active member of the New Inventors Club, Computer Society, and Environmental Society.'
      ]
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        
        <div className="timeline">
          {experiences.map((exp, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-date">{exp.period}</div>
              <div className="card timeline-card">
                <h3 className="timeline-role">{exp.role}</h3>
                <h4 className="timeline-company">{exp.company}</h4>
                <p className="timeline-desc">{exp.description}</p>
                <ul className="timeline-bullets">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
