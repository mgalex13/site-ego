const StudioSection = () => (
  <section id="studio" className="studio-section">
    <div className="site-container studio-editorial">
      <div className="studio-inner">
        <h2>Studio</h2>
        <div>
          <p className="studio-lead">EGO Architecture is an architecture and urban planning practice in Bucharest.</p>
          <p>Our work spans residential and commercial design, adaptive reuse, public spaces and urban planning. We approach each project through its site, programme, budget and regulatory context, from initial studies to technical documentation.</p>
          <a className="text-link" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="studio-portraits">
        <figure>
          <img src="/approach_meeting.jpg" alt="Elena Gogean working with planning drawings" loading="lazy" />
          <figcaption><strong>Elena Gogean</strong><span>Urban planner</span></figcaption>
        </figure>
        <figure>
          <img src="/collab_concrete.jpg" alt="Alexandru Milea visiting a project site" loading="lazy" />
          <figcaption><strong>Alexandru Milea</strong><span>Urban planner</span></figcaption>
        </figure>
      </div>
    </div>
  </section>
);
export default StudioSection;
