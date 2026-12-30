const HeroSection = () => (
  <section id="home" className="hero site-container">
    <div className="hero-copy">
      <h1 className="hero-wordmark"><span>EGO</span><span>Architecture</span></h1>
      <p className="hero-description">Architecture and urban planning practice based in Bucharest, Romania.</p>
      <p className="hero-disciplines">Urbanism · Residential · Commercial · Restoration</p>
      <a className="text-link" href="#work">View selected work <span aria-hidden="true">↓</span></a>
    </div>
    <figure className="hero-figure">
      <a href="#project-curtici">
        <img src="/project_e.jpg" alt="Detail of the Plan Urbanistic General Oraș Curtici" fetchPriority="high" />
      </a>
      <figcaption><span>Plan Urbanistic General Oraș Curtici · Detail</span><span>Arad, 2024</span></figcaption>
    </figure>
  </section>
);
export default HeroSection;
