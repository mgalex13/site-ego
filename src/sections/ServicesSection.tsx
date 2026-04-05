import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Animated SVG Diagram Components
const SF_Diagram = ({ isActive }: { isActive: boolean }) => (
  <svg
    viewBox="0 0 200 200"
    className={`w-full h-full transition-all duration-500 ${
      isActive ? 'text-forest' : 'text-foreground/20'
    }`}
  >
    {/* Concept volume - wireframe cube */}
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className={`transition-all duration-1000 ${
        isActive ? 'opacity-100' : 'opacity-40'
      }`}
    >
      {/* Front face */}
      <rect x="60" y="80" width="80" height="80" />
      {/* Back face */}
      <rect x="40" y="60" width="80" height="80" />
      {/* Connecting lines */}
      <line x1="60" y1="80" x2="40" y2="60" />
      <line x1="140" y1="80" x2="120" y2="60" />
      <line x1="140" y1="160" x2="120" y2="140" />
      <line x1="60" y1="160" x2="40" y2="140" />
      {/* Volume indicators */}
      <line x1="50" y1="50" x2="50" y2="30" strokeDasharray="4 2" />
      <line x1="45" y1="35" x2="55" y2="35" />
      <text x="60" y="35" fontSize="8" fill="currentColor" stroke="none">
        H=12m
      </text>
    </g>
    {/* Animate stroke when active */}
    {isActive && (
      <style>{`
        @keyframes drawCube {
          from { stroke-dashoffset: 1000; }
          to { stroke-dashoffset: 0; }
        }
        g { stroke-dasharray: 1000; animation: drawCube 1.5s ease-out forwards; }
      `}</style>
    )}
  </svg>
);

const PUZ_Diagram = ({ isActive }: { isActive: boolean }) => (
  <svg
    viewBox="0 0 200 200"
    className={`w-full h-full transition-all duration-500 ${
      isActive ? 'text-forest' : 'text-foreground/20'
    }`}
  >
    {/* Site context diagram */}
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className={`transition-all duration-1000 ${
        isActive ? 'opacity-100' : 'opacity-40'
      }`}
    >
      {/* Site boundary */}
      <rect x="30" y="40" width="140" height="120" strokeDasharray="6 3" />
      {/* Building footprint */}
      <rect x="70" y="80" width="60" height="60" />
      {/* Access roads */}
      <line x1="100" y1="160" x2="100" y2="180" />
      <line x1="30" y1="110" x2="10" y2="110" />
      {/* North arrow */}
      <polygon points="160,60 165,75 155,75" fill="currentColor" />
      <text x="155" y="55" fontSize="8" fill="currentColor" stroke="none">
        N
      </text>
      {/* Setback lines */}
      <line x1="65" y1="75" x2="135" y2="75" strokeDasharray="2 2" opacity="0.5" />
      <line x1="65" y1="145" x2="135" y2="145" strokeDasharray="2 2" opacity="0.5" />
      <line x1="65" y1="75" x2="65" y2="145" strokeDasharray="2 2" opacity="0.5" />
      <line x1="135" y1="75" x2="135" y2="145" strokeDasharray="2 2" opacity="0.5" />
    </g>
  </svg>
);

const DTAC_Diagram = ({ isActive }: { isActive: boolean }) => (
  <svg
    viewBox="0 0 200 200"
    className={`w-full h-full transition-all duration-500 ${
      isActive ? 'text-forest' : 'text-foreground/20'
    }`}
  >
    {/* Exploded view - building layers */}
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className={`transition-all duration-1000 ${
        isActive ? 'opacity-100' : 'opacity-40'
      }`}
    >
      {/* Foundation layer */}
      <rect x="50" y="150" width="100" height="15" />
      <line x1="55" y1="157" x2="145" y2="157" strokeDasharray="2 2" />
      {/* Structure layer */}
      <rect x="55" y="125" width="90" height="20" />
      <line x1="60" y1="132" x2="140" y2="132" />
      <line x1="60" y1="138" x2="140" y2="138" />
      {/* Facade layer */}
      <rect x="60" y="100" width="80" height="20" />
      <rect x="70" y="105" width="15" height="10" />
      <rect x="105" y="105" width="15" height="10" />
      {/* Roof layer */}
      <polygon points="60,100 100,75 140,100" />
      <line x1="70" y1="93" x2="130" y2="93" strokeDasharray="2 2" />
      {/* Explosion indicators */}
      <line x1="160" y1="82" x2="160" y2="95" markerEnd="url(#arrowhead)" />
      <line x1="160" y1="107" x2="160" y2="118" />
      <line x1="160" y1="132" x2="160" y2="143" />
      {/* Labels */}
      <text x="165" y="90" fontSize="7" fill="currentColor" stroke="none">
        Roof
      </text>
      <text x="165" y="115" fontSize="7" fill="currentColor" stroke="none">
        Facade
      </text>
      <text x="165" y="140" fontSize="7" fill="currentColor" stroke="none">
        Structure
      </text>
      <defs>
        <marker id="arrowhead" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
          <polygon points="0 0, 6 2, 0 4" fill="currentColor" />
        </marker>
      </defs>
    </g>
  </svg>
);

const PTh_Diagram = ({ isActive }: { isActive: boolean }) => (
  <svg
    viewBox="0 0 200 200"
    className={`w-full h-full transition-all duration-500 ${
      isActive ? 'text-forest' : 'text-foreground/20'
    }`}
  >
    {/* Structural joint detail */}
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={`transition-all duration-1000 ${
        isActive ? 'opacity-100' : 'opacity-40'
      }`}
    >
      {/* Main beam */}
      <rect x="30" y="85" width="100" height="30" />
      {/* Column connection */}
      <rect x="115" y="115" width="30" height="60" />
      {/* Bolt pattern */}
      <circle cx="125" cy="100" r="4" />
      <circle cx="135" cy="100" r="4" />
      <circle cx="125" cy="110" r="4" />
      <circle cx="135" cy="110" r="4" />
      {/* Weld symbols */}
      <path d="M 115 85 L 110 80 L 120 80 Z" fill="currentColor" />
      <path d="M 145 85 L 140 80 L 150 80 Z" fill="currentColor" />
      {/* Dimension lines */}
      <line x1="30" y1="75" x2="130" y2="75" />
      <line x1="30" y1="72" x2="30" y2="78" />
      <line x1="130" y1="72" x2="130" y2="78" />
      <text x="75" y="70" fontSize="8" fill="currentColor" stroke="none">
        3000
      </text>
      {/* Hatching */}
      <line x1="35" y1="90" x2="45" y2="100" />
      <line x1="45" y1="90" x2="55" y2="100" />
      <line x1="55" y1="90" x2="65" y2="100" />
      <line x1="65" y1="90" x2="75" y2="100" />
      <line x1="75" y1="90" x2="85" y2="100" />
      <line x1="85" y1="90" x2="95" y2="100" />
      <line x1="95" y1="90" x2="105" y2="100" />
      <line x1="105" y1="90" x2="115" y2="100" />
    </g>
  </svg>
);

const services = [
  {
    code: 'SF',
    title: 'Studiu de Fezabilitate',
    subtitle: 'Feasibility Study',
    description: 'Concept and volume diagrams. We analyze site potential, constraints, and opportunities.',
    diagram: SF_Diagram,
  },
  {
    code: 'PUZ / PUD',
    title: 'Urbanism',
    subtitle: 'Zoning Plan',
    description: 'Context and site integration diagrams. Urban planning and regulatory compliance.',
    diagram: PUZ_Diagram,
  },
  {
    code: 'DTAC',
    title: 'Autorizare',
    subtitle: 'Building Permit',
    description: 'Exploded view showing layers of a building. Complete documentation for approvals.',
    diagram: DTAC_Diagram,
  },
  {
    code: 'PTh',
    title: 'Proiect Tehnic',
    subtitle: 'Technical Project',
    description: 'Macro detail of structural joints and facade sections. Precision engineering.',
    diagram: PTh_Diagram,
  },
];

const complementaryServices = [
  'Interior Design',
  'Consulting',
  'Landscaping',
  'Site Coordination',
  'Tender Documentation',
];

const ServicesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: '4vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Animate service cards
      const cards = sectionRef.current?.querySelectorAll('.service-card');
      cards?.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: '6vh', opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative bg-paper py-[10vh] px-[6vw]"
    >
      {/* Header */}
      <div ref={headerRef} className="mb-[8vh]">
        <h2 className="text-display text-forest text-[clamp(36px,5vw,72px)] mb-4">
          WHAT WE DO
        </h2>
        <p className="text-base text-foreground/70 max-w-md">
          From feasibility to build. Complete architectural services.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-[10vh]">
        {services.map((service, index) => {
          const DiagramComponent = service.diagram;
          const isActive = activeIndex === index;

          return (
            <div
              key={service.code}
              className="service-card group cursor-pointer"
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {/* Diagram container */}
              <div
                className={`relative aspect-square bg-foreground/5 mb-6 p-6 transition-all duration-500 ${
                  isActive ? 'bg-forest/10' : ''
                }`}
              >
                <DiagramComponent isActive={isActive} />
                {/* Code label */}
                <span
                  className={`absolute top-4 left-4 font-mono text-xs transition-colors duration-500 ${
                    isActive ? 'text-forest' : 'text-foreground/40'
                  }`}
                >
                  {service.code}
                </span>
              </div>

              {/* Content */}
              <div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-1 group-hover:text-forest transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs text-foreground/50 uppercase tracking-wider mb-3">
                  {service.subtitle}
                </p>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Complementary Services */}
      <div className="border-t border-foreground/10 pt-[6vh]">
        <p className="text-micro text-foreground/50 mb-6">
          COMPLEMENTARY SERVICES
        </p>
        <div className="flex flex-wrap gap-4">
          {complementaryServices.map(service => (
            <span
              key={service}
              className="px-4 py-2 border border-foreground/20 text-sm text-foreground/80 hover:border-forest hover:text-forest transition-colors cursor-default"
            >
              {service}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
