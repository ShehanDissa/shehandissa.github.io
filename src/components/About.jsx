
const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="grid-2" style={{ marginTop: '3rem' }}>
          <div className="about-content">
            <h3>Bridging Code and Creative Layouts</h3>
            <p style={{ fontSize: '1.15rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
              I am a <strong>Computer Science Undergraduate & Trainee Software Engineer</strong> with a strong foundation in programming, frontend development, and digital graphic design.
            </p>
            <p style={{ marginBottom: '1.5rem' }}>
              Currently studying for my BSc (Hons) in Computer Science at the Informatics Institute of Technology (IIT), I excel at translating layout designs into responsive frontend architectures. I understand how to write clean component structures in React while maintaining visual consistency.
            </p>
            <p>
              Adept at leveraging my technical programming skills (Java, C, Python, JavaScript) alongside a creative design toolkit (Figma, SCSS) to build interactive digital products that are intuitive and fully responsive.
            </p>
          </div>

          <div className="about-pillars">
            <div className="card pillar-card">
              <div className="pillar-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div className="pillar-details">
                <h4>UI/UX Design</h4>
                <p>Establishing layout flows, wireframing interfaces, structuring comprehensive Design Systems, and prototyping high-fidelity user journeys in Figma.</p>
              </div>
            </div>

            <div className="card pillar-card">
              <div className="pillar-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-secondary">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                  <line x1="14" y1="4" x2="10" y2="20" />
                </svg>
              </div>
              <div className="pillar-details">
                <h4>Frontend Development</h4>
                <p>Writing responsive, high-performance HTML/CSS, React components, and integrating interactive 3D assets with Three.js and Framer Motion.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
