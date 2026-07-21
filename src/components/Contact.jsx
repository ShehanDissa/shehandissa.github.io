import { useState } from 'react';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const emailAddress = 'shehandissanayake8@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section" style={{ borderBottom: 'none' }}>
      <div className="container">
        <h2 className="section-title">Get in Touch</h2>
        <p style={{ textAlign: 'center', maxWidth: '600px', margin: '1rem auto 3rem' }}>
          Have a project idea, want to collaborate, or just want to chat about UI/UX design and frontend development? Let's connect!
        </p>

        <div className="contact-card card">
          <div className="contact-main">
            <h3>Start a Conversation</h3>
            <p>I am currently open to freelance opportunities, full-time roles, and design collaborations.</p>
            
            <div className="email-copy-container">
              <span className="email-text">{emailAddress}</span>
              <button className="btn btn-secondary copy-btn" onClick={handleCopyEmail}>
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

          <div className="contact-links-grid">
            <a href={`mailto:${emailAddress}`} className="contact-link-item">
              <div className="contact-link-icon mail">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <div className="contact-link-text">
                <span>Email Direct</span>
                <strong>Send an Email</strong>
              </div>
            </a>

            <a href="https://www.linkedin.com/in/shehandissanayake2003/" target="_blank" rel="noopener noreferrer" className="contact-link-item">
              <div className="contact-link-icon linkedin">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </div>
              <div className="contact-link-text">
                <span>LinkedIn</span>
                <strong>Connect with me</strong>
              </div>
            </a>

            <a href="https://github.com/ShehanDissa" target="_blank" rel="noopener noreferrer" className="contact-link-item">
              <div className="contact-link-icon github">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </div>
              <div className="contact-link-text">
                <span>GitHub</span>
                <strong>Check out my code</strong>
              </div>
            </a>

            {/* Resume Download Link: maps to window.print() if local file not set, or opens a PDF */}
            <a href="#" onClick={(e) => { e.preventDefault(); window.print(); }} className="contact-link-item resume">
              <div className="contact-link-icon resume-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </div>
              <div className="contact-link-text">
                <span>Resume</span>
                <strong>Download Portfolio / CV</strong>
              </div>
            </a>
          </div>
        </div>

        <footer style={{ marginTop: '5rem', textAlign: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
          <p style={{ fontSize: '0.9rem' }}>
            &copy; {new Date().getFullYear()} Shehan Dissanayake. Designed with Figma, built using React + Three.js + Framer Motion.
          </p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
