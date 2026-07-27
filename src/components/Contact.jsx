import { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const emailAddress = 'shehandissanayake8@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section" style={{ borderBottom: 'none', paddingBottom: '3rem' }}>
      <div className="container">
        {/* Main Clean Contact Card (Matching Reference Aesthetic) */}
        <motion.div 
          className="card"
          style={{ padding: '3.5rem 3rem', borderRadius: 'var(--radius-lg)', position: 'relative', overflow: 'hidden' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="grid-2" style={{ alignItems: 'center', gap: '3rem' }}>
            {/* Left Column: Heading, Info & Email Copy Box */}
            <div style={{ textAlign: 'left' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-primary)', display: 'block', marginBottom: '0.5rem' }}>
                Get In Touch
              </span>
              <h2 style={{ fontSize: '2.6rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--text-main)', lineHeight: '1.15' }}>
                Let's work together
              </h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '2rem', maxWidth: '500px' }}>
                I am currently available for freelance projects, design collaborations, and full-time UI/UX or Frontend Engineering roles.
              </p>

              {/* Email Copy Container */}
              <div className="email-copy-container" style={{ background: 'rgba(0, 0, 0, 0.3)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '0.5rem 0.5rem 0.5rem 1.25rem' }}>
                <span className="email-text" style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-main)' }}>
                  {emailAddress}
                </span>
                <button className="btn btn-secondary copy-btn" onClick={handleCopyEmail} style={{ padding: '0.55rem 1.2rem', borderRadius: 'var(--radius-sm)' }}>
                  {copied ? 'Copied!' : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
                        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
                      </svg>
                      Copy Email
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Column: Quick Action Contact Buttons Stack */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <a href={`mailto:${emailAddress}`} className="contact-link-item" style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-color)', padding: '1.2rem 1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '1.2rem', textDecoration: 'none', transition: 'all 0.2s ease' }}>
                <div className="contact-link-icon mail" style={{ background: 'var(--color-primary-glow)', color: 'var(--color-primary)', width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div className="contact-link-text">
                  <span style={{ fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block' }}>Email Direct</span>
                  <strong style={{ fontSize: '1.05rem', color: 'var(--text-main)' }}>Send an Email</strong>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/shehandissanayake2003/" target="_blank" rel="noopener noreferrer" className="contact-link-item" style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-color)', padding: '1.2rem 1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '1.2rem', textDecoration: 'none', transition: 'all 0.2s ease' }}>
                <div className="contact-link-icon linkedin" style={{ background: 'rgba(6, 182, 212, 0.15)', color: '#06b6d4', width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </div>
                <div className="contact-link-text">
                  <span style={{ fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block' }}>LinkedIn</span>
                  <strong style={{ fontSize: '1.05rem', color: 'var(--text-main)' }}>Connect with me</strong>
                </div>
              </a>

              <a href="https://github.com/ShehanDissa" target="_blank" rel="noopener noreferrer" className="contact-link-item" style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-color)', padding: '1.2rem 1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '1.2rem', textDecoration: 'none', transition: 'all 0.2s ease' }}>
                <div className="contact-link-icon github" style={{ background: 'rgba(255, 255, 255, 0.1)', color: 'var(--text-main)', width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </div>
                <div className="contact-link-text">
                  <span style={{ fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block' }}>GitHub</span>
                  <strong style={{ fontSize: '1.05rem', color: 'var(--text-main)' }}>Check out my code</strong>
                </div>
              </a>

              <a href="#" onClick={(e) => { e.preventDefault(); window.print(); }} className="contact-link-item resume" style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-color)', padding: '1.2rem 1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '1.2rem', textDecoration: 'none', transition: 'all 0.2s ease' }}>
                <div className="contact-link-icon resume-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                </div>
                <div className="contact-link-text">
                  <span style={{ fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block' }}>Resume</span>
                  <strong style={{ fontSize: '1.05rem', color: 'var(--text-main)' }}>Download Portfolio / CV</strong>
                </div>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Clean Reference-Style Footer */}
        <footer style={{ marginTop: '4rem', borderTop: '1px solid var(--border-color)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            &copy; {new Date().getFullYear()} Shehan Maduwantha. All rights reserved.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a href="https://www.linkedin.com/in/shehandissanayake2003/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.2s ease' }} title="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a href="https://github.com/ShehanDissa" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.2s ease' }} title="GitHub">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
            <a href={`mailto:${emailAddress}`} style={{ color: 'var(--text-muted)', transition: 'color 0.2s ease' }} title="Email">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
