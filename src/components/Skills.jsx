
const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
      skills: [
        'TypeScript',
        'JavaScript (ES6+)',
        'Python',
        'Java',
        'C / C++',
        'C#',
        'SQL / PostgreSQL',
        'PHP'
      ]
    },
    {
      title: 'UI/UX Design & CSS',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-secondary">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <circle cx="12" cy="11" r="3" />
        </svg>
      ),
      skills: [
        'Figma & FigJam',
        'UI/UX Design Systems',
        'Wireframing & Prototyping',
        'Tailwind CSS',
        'SCSS / SASS',
        'Responsive Web Design',
        'CSS Grid & Flexbox',
        'Micro-interactions'
      ]
    },
    {
      title: 'Frameworks & Tools',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#10b981' }}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      ),
      skills: [
        'React.js & Next.js',
        'Node.js & Express',
        'Three.js / R3F',
        'Framer Motion',
        'REST & GraphQL APIs',
        'Git & GitHub',
        'Vite & Webpack',
        'Docker & Cloud Services',
        'VS Code & Linux'
      ]
    }
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">My Toolkit</h2>
        <p style={{ textAlign: 'center', maxWidth: '600px', margin: '1rem auto 3rem' }}>
          Here are the tools, technologies, and methodologies I use to design interfaces and build interactive applications.
        </p>

        <div className="grid-3">
          {skillCategories.map((category) => (
            <div key={category.title} className="card skill-category-card">
              <div className="skill-category-header">
                <div className="skill-category-icon">
                  {category.icon}
                </div>
                <h3>{category.title}</h3>
              </div>
              <div className="skills-badge-list">
                {category.skills.map((skill) => (
                  <div key={skill} className="skill-badge">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
