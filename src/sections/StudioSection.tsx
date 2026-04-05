import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const StudioSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // Left image entrance + exit
      scrollTl.fromTo(
        imageRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );
      scrollTl.to(
        imageRef.current,
        { x: '-14vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      // Green panel entrance + exit
      scrollTl.fromTo(
        panelRef.current,
        { x: '40vw', opacity: 0.8 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );
      scrollTl.to(
        panelRef.current,
        { x: '18vw', opacity: 0.3, ease: 'power2.in' },
        0.7
      );

      // Headline
      scrollTl.fromTo(
        headlineRef.current,
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.08
      );
      scrollTl.to(
        headlineRef.current,
        { opacity: 0.2, ease: 'power2.in' },
        0.7
      );

      // Body
      scrollTl.fromTo(
        bodyRef.current,
        { y: '5vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.12
      );
      scrollTl.to(bodyRef.current, { opacity: 0.2, ease: 'power2.in' }, 0.72);

      // CTA
      scrollTl.fromTo(
        ctaRef.current,
        { y: '4vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.15
      );
      scrollTl.to(ctaRef.current, { opacity: 0, ease: 'power2.in' }, 0.75);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} id="studio" className="section-pinned bg-paper">
      {/* Left image */}
      <img
        ref={imageRef}
        src="/studio_workspace.jpg"
        alt="Architecture studio workspace"
        className="absolute left-0 top-0 w-[60vw] h-full object-cover z-[2]"
      />

      {/* Right green panel */}
      <div
        ref={panelRef}
        className="absolute right-0 top-0 w-[40vw] h-full bg-forest z-[1]"
      />

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[64vw] top-[18vh] w-[30vw] z-[3] text-display text-paper leading-[0.95] text-[clamp(28px,3.5vw,56px)]"
      >
        <span className="block">A SMALL</span>
        <span className="block">TEAM WITH</span>
        <span className="block">BIG STANDARDS</span>
      </h2>

      {/* Body */}
      <p
        ref={bodyRef}
        className="absolute left-[64vw] top-[50vh] w-[28vw] z-[3] text-base text-paper/80 leading-relaxed"
      >
        We keep the studio lean so the work stays personal—and every detail gets
        defended.
      </p>

      {/* CTA */}
      <button
        ref={ctaRef}
        onClick={scrollToContact}
        className="absolute left-[64vw] bottom-[12vh] z-[3] cta-button text-paper hover:text-paper/80"
      >
        <span>Meet the team</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </section>
  );
};

export default StudioSection;
