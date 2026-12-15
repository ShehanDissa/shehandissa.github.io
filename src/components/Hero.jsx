import portrait from '../assets/IMG_5258.JPG.jpeg';

const SocialIcon = ({ label, href, children }) => (
  <a className="hero-social" href={href} aria-label={label} target={href.startsWith('mailto:') ? undefined : '_blank'} rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}>
    {children}
  </a>
);

const Hero = () => (
  <section id="hero" className="hero-section">
    <div className="hero-backdrop" aria-hidden="true">
      <img src={portrait} alt="" fetchPriority="high" />
    </div>
    <div className="hero-frame" aria-hidden="true" />

    <div className="hero-side-note" aria-hidden="true">KANDY&nbsp; / &nbsp;SRI LANKA</div>
    <div className="hero-content">
      <p className="eyebrow hero-eyebrow">BSc (Hons) Computer Science <span>·</span> Trainee Software Engineer</p>
      <h1>Shehan Maduwantha Dissanayake</h1>
      <p className="hero-description">
        I shape thoughtful digital experiences, from the first Figma frame to the final line of code.
        Currently building user-friendly web products at Informatics International.
      </p>

      <div className="hero-socials" aria-label="Social links">
        <SocialIcon label="GitHub" href="https://github.com/ShehanDissa">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.8a5.3 5.3 0 0 0-1.4-3.7 4.9 4.9 0 0 0-.1-3.7s-1.2-.4-4 1.4a13.8 13.8 0 0 0-7.2 0C4.8.9 3.6 1.3 3.6 1.3a4.9 4.9 0 0 0-.1 3.7 5.3 5.3 0 0 0-1.4 3.7c0 5.3 3.2 6.5 6.2 6.8a3.4 3.4 0 0 0-.9 2.6V22" /></svg>
        </SocialIcon>
        <SocialIcon label="LinkedIn" href="https://www.linkedin.com/in/shehan-dissanayake2003/">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
        </SocialIcon>
        <SocialIcon label="Email Shehan" href="mailto:shehandissanayake8@gmail.com">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.9 5.7a2 2 0 0 1-2.2 0L2 7" /></svg>
        </SocialIcon>
      </div>

      <a className="hero-work-link" href="#projects">Explore selected work <span aria-hidden="true">↓</span></a>
    </div>

    <div className="hero-bottomline" aria-hidden="true">
      <span>PRODUCT DESIGN</span><span>FRONTEND</span><span>CREATIVE TECHNOLOGY</span>
    </div>
    <a className="scroll-cue" href="#about" aria-label="Scroll to introduction"><span />Scroll to explore</a>
  </section>
);

export default Hero;
