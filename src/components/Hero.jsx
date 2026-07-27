import { motion } from 'framer-motion';
import profileImg from '../assets/profile.png';

const TOOLS = [
  { name: 'Figma', color: '#f24e1e' },
  { name: 'React', color: '#61dafb' },
  { name: 'Java', color: '#f89820' },
  { name: 'Spring Boot', color: '#6db33f' },
  { name: 'SCSS', color: '#cc6699' },
  { name: 'VS Code', color: '#007acc' },
];

const Hero = () => {
  return (
    <section id="hero" className="hero-section" style={{ minHeight: '100svh', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: '90px', position: 'relative' }}>
      <div className="container" style={{ width: '100%' }}>
        <div className="grid-2" style={{ alignItems: 'flex-start' }}>
          {/* Left Column: Typography & Info (Refined vertical margins and gaps) */}
          <motion.div 
            className="hero-text-content"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ textAlign: 'left', zIndex: 2, paddingTop: '1.5rem' }}
          >
            {/* Live Availability Status Eyebrow Badge */}
            <div className="hero-status-badge">
              <span className="pulse-dot" />
              <span>AVAILABLE FOR FREELANCE & FULL-TIME ROLES</span>
            </div>

            <span style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--color-primary)', display: 'block', marginBottom: '0.2rem' }}>
              Hello, I'm
            </span>
            <h1 className="hero-title" style={{ fontSize: '3.6rem', fontWeight: 800, lineHeight: '1.05', marginTop: '0', marginBottom: '0.5rem', color: 'var(--text-main)' }}>
              Shehan Maduwantha
            </h1>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.0rem' }} className="text-gradient">
              UI/UX Engineer & Trainee Software Engineer
            </h2>
            <p className="hero-desc" style={{ fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: '1.55', color: 'var(--text-muted)' }}>
              I design and build user-centered digital experiences that are intuitive, accessible, and impactful.
            </p>

            <div className="hero-actions" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#projects" className="btn btn-primary" style={{ padding: '0.75rem 1.75rem', borderRadius: '9999px' }}>
                View My Work
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
              <a href="#contact" className="btn btn-secondary" style={{ padding: '0.75rem 1.75rem', borderRadius: '9999px' }}>
                Contact Me
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </a>
            </div>

            {/* Tools I Use Row */}
            <div className="hero-tools-row">
              <span className="hero-tools-label">Tools I use</span>
              <div className="hero-tools-list">
                {TOOLS.map((tool) => (
                  <span key={tool.name} className="tool-badge">
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: tool.color }} />
                    {tool.name}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Portrait Photo with Figma Inner Glow Selection Frame */}
          <motion.div
            className="hero-image-column flex-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
          >
            <div className="hero-image-wrapper">
              {/* Framer Motion Figma Selection Frame with Inner Shadow Effect */}
              <motion.div 
                className="figma-frame-overlay"
                animate={{
                  boxShadow: [
                    'inset 0 0 25px rgba(13, 153, 255, 0.25), 0 0 20px rgba(13, 153, 255, 0.3)',
                    'inset 0 0 45px rgba(13, 153, 255, 0.4), 0 0 35px rgba(13, 153, 255, 0.5)',
                    'inset 0 0 25px rgba(13, 153, 255, 0.25), 0 0 20px rgba(13, 153, 255, 0.3)'
                  ]
                }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              >
                {/* Corner Resize Handles */}
                <div className="figma-handle tl" />
                <div className="figma-handle tr" />
                <div className="figma-handle bl" />
                <div className="figma-handle br" />
              </motion.div>

              {/* Animated Figma Mouse Cursor with User Tag Badge */}
              <motion.div
                className="figma-cursor-wrapper"
                animate={{
                  x: [40, 220, 160, 20, 40],
                  y: [60, 120, 280, 200, 60],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 8,
                  ease: 'easeInOut',
                }}
              >
                <svg className="figma-cursor-pointer" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M5 3l14 9-7 2-2 7L5 3z" />
                </svg>
                <div className="figma-cursor-badge">
                  Shehan Dissanayake (UI/UX)
                </div>
              </motion.div>

              <div className="hero-image-glow" />
              <img 
                src={profileImg} 
                alt="Shehan Maduwantha - UI/UX Engineer" 
                className="hero-profile-img"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
