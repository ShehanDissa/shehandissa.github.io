import { motion } from 'framer-motion';
import ThreeScene from './ThreeScene';

const Hero = ({ theme }) => {
  return (
    <section id="hero" className="hero-section" style={{ minHeight: '100svh', display: 'flex', alignItems: 'center', paddingTop: '80px' }}>
      <div className="container" style={{ width: '100%' }}>
        <div className="grid-2">
          {/* Typography Text Intro Column */}
          <motion.div 
            className="hero-text-content"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ textAlign: 'left' }}
          >
            <span className="hero-eyebrow">HI, I'M SHEHAN MADUWANTHA</span>
            <h1 className="hero-title" style={{ marginTop: '0.5rem', marginBottom: '1.5rem', lineHeight: '1.1' }}>
              Trainee Software Engineer & <span className="text-gradient">Frontend Developer</span>
            </h1>
            <p className="hero-desc" style={{ fontSize: '1.2rem', marginBottom: '2.5rem', lineHeight: '1.6' }}>
              Computer Science undergraduate at IIT Sri Lanka, specializing in building responsive web systems (React, Java, Spring Boot) and interactive frontend layouts.
            </p>
            <div className="hero-actions" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#projects" className="btn btn-primary">
                View My Work
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
              <a href="#contact" className="btn btn-secondary">
                Let's Talk
              </a>
            </div>
          </motion.div>

          {/* Interactive 3D Canvas Column */}
          <motion.div 
            className="hero-scene-content flex-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, delay: 0.2, ease: 'easeOut' }}
          >
            <ThreeScene theme={theme} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
