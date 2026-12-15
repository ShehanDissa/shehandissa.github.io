import { useState } from 'react';

const emailAddress = 'shehandissanayake8@gmail.com';
const cvPath = `${import.meta.env.BASE_URL}SHEHAN-DISSANAYAKE-CV.pdf`;

const contactLinks = [
  { label: 'Email', value: emailAddress, href: `mailto:${emailAddress}` },
  { label: 'Location', value: 'Kandy, Sri Lanka' },
  { label: 'LinkedIn', value: 'linkedin.com/in/shehan-dissanayake2003', href: 'https://www.linkedin.com/in/shehan-dissanayake2003/' },
  { label: 'Personal site', value: 'shehandissa.github.io', href: 'https://shehandissa.github.io/' },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${emailAddress}`;
    }
  };

  return (
    <section id="contact" className="page-section contact-section">
      <p className="eyebrow"><span className="section-index">05</span> Have a project in mind?</p>
      <div className="contact-main">
        <div>
          <h2>Let’s make<br />something useful.</h2>
          <a className="contact-cv-link" href={cvPath} download="Shehan-Dissanayake-CV.pdf">
            Download my CV <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="contact-details">
          <p>I’m open to thoughtful collaborations, freelance work, and new opportunities in design and frontend development.</p>
          <dl className="contact-list">
            {contactLinks.map((item) => (
              <div className="contact-row" key={item.label}>
                <dt>{item.label}</dt>
                <dd>
                  {item.href
                    ? <a href={item.href} target={item.href.startsWith('https://') ? '_blank' : undefined} rel={item.href.startsWith('https://') ? 'noreferrer' : undefined}>{item.value}<span aria-hidden="true">↗</span></a>
                    : item.value}
                </dd>
              </div>
            ))}
          </dl>
          <button className="copy-email" type="button" onClick={copyEmail}>{copied ? 'Email copied' : 'Copy email address'}</button>
        </div>
      </div>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Shehan Maduwantha Dissanayake</span>
        <span>Designed with care in Sri Lanka</span>
        <div className="footer-links">
          <a href="https://github.com/ShehanDissa" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <a href="https://www.linkedin.com/in/shehan-dissanayake2003/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          <a href="#hero">Back to top ↑</a>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
