import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'Locuință unifamilială P+1',
    category: 'DTAC - PTh / Residential',
    year: '2024',
    description: 'Casa A, jud. Arad',
    image: '/project_a.jpg',
  },
  {
    id: 2,
    title: 'Conversie clădire industrială în hub creativ',
    category: 'DTAC - PTh / Conversie funcțională',
    year: '2026',
    description: 'Atelier B, jud. Caraș-Severin',
    image: '/project_b.jpg',
  },
  {
    id: 3,
    title: 'Reabilitare zonă centrală Oraș',
    category: 'DTAC - PTh / Spații Publice',
    year: '2024',
    description: 'Vila C, jud. Timiș',
    image: '/project_c.jpg',
  },
  {
    id: 4,
    title: 'Plan Urbanistic General Oraș Curtici',
    category: 'PUG / Oraș',
    year: '2024',
    description: 'jud. Arad',
    image: '/project_b_a.jpg',
  },
  {
    id: 5,
    title: 'Plan Urbanistic General Comuna Petriș',
    category: 'PUG / Comună',
    year: '2024',
    description: 'jud. Arad',
    image: '/project_c.jpg',
  },
];

const WorkSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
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

      // Cards animation
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        const frame = card.querySelector('.green-frame');
        const image = card.querySelector('img');
        const content = card.querySelector('.card-content');

        gsap.fromTo(
          frame,
          { y: '8vh', opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        gsap.fromTo(
          image,
          { scale: 1.06, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            delay: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        gsap.fromTo(
          content,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: 0.2 + index * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Parallax on image
        gsap.to(image, {
          y: '4vh',
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative bg-paper py-[8vh] px-[6vw]"
    >
      {/* Header */}
      <div ref={headerRef} className="mb-[6vh]">
        <h2 className="text-display text-forest text-[clamp(36px,5vw,72px)] mb-4">
          SELECTED WORK
        </h2>
        <p className="text-base text-foreground/70 max-w-md">
          Our featured projects across residential, commercial, and urban planning.
        </p>
      </div>

      {/* Project cards */}
      <div className="space-y-[6vh]">
        {projects.map((project, index) => (
          <div
            key={project.id}
            ref={el => { cardsRef.current[index] = el; }}
            className="group cursor-pointer"
          >
            {/* Green frame with image */}
            <div className="green-frame relative bg-forest p-[2.2vw]">
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Card content */}
            <div className="card-content mt-[2vh] flex items-start justify-between">
              <div>
                <h3 className="font-display font-semibold text-2xl text-foreground mb-1">
                  {project.title}
                </h3>
                <p className="text-sm text-foreground/60">
                  {project.category}
                  {project.description && ` · ${project.description}`}
                  {project.year && ` · ${project.year}`}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full border border-foreground/20 flex items-center justify-center transition-all duration-300 group-hover:bg-forest group-hover:border-forest">
                <ArrowUpRight className="w-4 h-4 text-foreground transition-colors duration-300 group-hover:text-paper" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkSection;
