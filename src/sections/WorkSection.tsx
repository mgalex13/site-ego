const projects = [
  {
    id: 1,
    title: 'Locuință unifamilială P+1',
    category: 'DTAC - PTh / Residential',
    year: '2024',
    description: 'jud. Arad',
    image: '/project_a.jpg',
  },
  {
    id: 2,
    title: 'Conversie clădire industrială în hub creativ',
    category: 'DTAC - PTh / Conversie funcțională',
    year: '2026',
    description: 'jud. Caraș-Severin',
    image: '/project_b.jpg',
  },
  {
    id: 3,
    title: 'Reabilitare zonă centrală Oraș',
    category: 'DTAC - PTh / Spații Publice',
    year: '2025',
    description: 'jud. Timiș',
    image: '/project_c.jpg',
  },
  {
    id: 4,
    title: 'Plan Urbanistic General Oraș Curtici',
    category: 'PUG / Oraș',
    year: '2024',
    description: 'jud. Arad',
    image: '/project_e.jpg',
  },
  {
    id: 5,
    title: 'Plan Urbanistic General Comuna Petriș',
    category: 'PUG / Comună',
    year: '2026',
    description: 'jud. Arad',
    image: '/project_f.jpg',
  },
];

const WorkSection = () => (
  <section id="work" className="site-container section-block">
    <div className="section-heading">
      <h2>Selected work</h2>
      <p>Architecture & urban planning</p>
    </div>
    <div className="project-grid">
      {projects.map((project) => (
        <article className="project" key={project.id} id={project.id === 4 ? 'project-curtici' : undefined}>
          <div className="project-image">
            <img src={project.image} alt={project.title} loading="lazy"
              className={project.id >= 4 ? 'project-plan' : ''} />
          </div>
          <div className="project-caption">
            <h3>{project.title}</h3>
            <p>{project.category} · {project.description} · {project.year}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);
export default WorkSection;
