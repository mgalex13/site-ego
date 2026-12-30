const services = [
  { code: 'SF', title: 'Studiu de Fezabilitate', description: 'Feasibility studies, site analysis and concept development.' },
  { code: 'PUG / PUZ / PUD', title: 'Urbanism', description: 'Urban planning documentation, zoning and site integration.' },
  { code: 'DTAC', title: 'Autorizare', description: 'Architectural documentation for building permits and approvals.' },
  { code: 'PTh', title: 'Proiect Tehnic', description: 'Technical design, construction drawings and detailing.' },
];

const ServicesSection = () => (
  <section id="services" className="site-container section-block">
    <div className="section-heading"><h2>Services</h2></div>
    <div className="service-list">
      {services.map(service => (
        <div className="service-row" key={service.code}>
          <span className="service-code">{service.code}</span>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
        </div>
      ))}
    </div>
    <p className="complementary"><strong>Also available:</strong> Interior design, consulting, landscaping, site coordination and tender documentation.</p>
  </section>
);
export default ServicesSection;
