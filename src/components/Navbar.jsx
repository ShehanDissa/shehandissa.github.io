import { useEffect, useState } from 'react';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Résumé', href: '#experience' },
  { name: 'Work', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];
const cvPath = `${import.meta.env.BASE_URL}SHEHAN-DISSANAYAKE-CV.pdf`;

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="site-nav" aria-label="Main navigation">
        <a href="#hero" className="brand-mark" aria-label="Shehan Maduwantha Dissanayake, home">
          <span className="brand-initial">S</span>
          <span className="brand-name">Shehan Maduwantha Dissanayake</span>
        </a>

        <div className="desktop-nav-links">
          {navLinks.map((link) => <a key={link.name} href={link.href}>{link.name}</a>)}
        </div>

        <div className="nav-end">
          <a className="nav-cv-link" href={cvPath} download="Shehan-Dissanayake-CV.pdf">Download CV <span aria-hidden="true">↓</span></a>
          <span className="nav-year">PORTFOLIO&nbsp; / &nbsp;{new Date().getFullYear()}</span>
          <button className="mobile-nav-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            <span /><span />
          </button>
        </div>
      </nav>

      <div className={`mobile-nav-links ${menuOpen ? 'is-open' : ''}`}>
        {navLinks.map((link) => (
          <a key={link.name} href={link.href} onClick={() => setMenuOpen(false)}>{link.name}</a>
        ))}
        <a href={cvPath} download="Shehan-Dissanayake-CV.pdf" onClick={() => setMenuOpen(false)}>Download CV ↓</a>
      </div>
    </header>
  );
};

export default Navbar;
