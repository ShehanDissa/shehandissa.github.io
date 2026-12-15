const skillGroups = [
  { title: 'Design', items: ['Figma & FigJam', 'UI/UX systems', 'Wireframing', 'Prototyping', 'Interaction design'] },
  { title: 'Frontend', items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'SCSS / SASS'] },
  { title: 'Tools & other', items: ['Framer Motion', 'Three.js', 'Node.js', 'Java', 'Git & GitHub', 'REST APIs'] },
];

const Skills = () => (
  <section id="skills" className="page-section toolkit-section">
    <div className="section-heading">
      <p className="eyebrow"><span className="section-index">04</span> What I work with</p>
      <h2>Selected toolkit</h2>
    </div>
    <div className="toolkit-grid">
      {skillGroups.map((group, index) => (
        <div className="toolkit-group" key={group.title}>
          <p className="toolkit-number">0{index + 1}</p>
          <h3>{group.title}</h3>
          <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
