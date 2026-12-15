const About = () => (
  <section id="about" className="page-section about-section">
    <div className="section-heading">
      <p className="eyebrow"><span className="section-index">01</span> A little about me</p>
      <h2>Good design makes<br />complex things feel simple.</h2>
    </div>

    <div className="about-grid">
      <p className="about-copy">
        I’m a trainee software engineer with a focus on UI/UX and frontend development. I enjoy
        turning complex problems into clear, approachable experiences—and seeing them through
        from a sketch to a polished product.
      </p>
      <dl className="about-facts">
        <div><dt>Based in</dt><dd>Kandy, Sri Lanka</dd></div>
        <div><dt>Studying</dt><dd>BSc (Hons) Computer Science · IIT</dd></div>
        <div><dt>At work</dt><dd>Informatics International Limited</dd></div>
      </dl>
    </div>
  </section>
);

export default About;
