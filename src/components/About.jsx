import { motion } from 'framer-motion';

const SKILLS_DATA = [
  { name: 'UI/UX Design & Figma', percentage: 95 },
  { name: 'Frontend (React & Next.js)', percentage: 92 },
  { name: 'TypeScript & JavaScript', percentage: 90 },
  { name: 'Design Systems & Tailwind/CSS', percentage: 88 },
  { name: 'Backend (Node.js & Java)', percentage: 82 },
  { name: '3D Web (Three.js / R3F)', percentage: 80 },
];

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="grid-2" style={{ alignItems: 'stretch', gap: '2rem' }}>
          {/* Left Card: About Me (Matching Reference) */}
          <motion.div
            className="card"
            style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--text-main)' }}>
                About Me
              </h3>
              <p style={{ fontSize: '1.05rem', lineHeight: '1.7', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                I'm a Trainee UI/UX Engineer & Frontend Developer passionate about creating meaningful digital experiences. I enjoy turning complex problems into simple, beautiful, and user-friendly solutions.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-primary)' }}>
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Colombo, Sri Lanka</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-primary)' }}>
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>shehandissanayake8@gmail.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-secondary)' }}>
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
                <span>IIT Sri Lanka (BSc Computer Science)</span>
              </div>
            </div>
          </motion.div>

          {/* Right Card: My Skills (Matching Reference) */}
          <motion.div
            className="card"
            style={{ padding: '2.5rem' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--text-main)' }}>
              My Skills
            </h3>

            <div className="skills-progress-list">
              {SKILLS_DATA.map((skill) => (
                <div key={skill.name} className="skill-progress-item">
                  <div className="skill-progress-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.percentage}%</span>
                  </div>
                  <div className="progress-bar-bg">
                    <div
                      className="progress-bar-fill"
                      style={{ width: `${skill.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
