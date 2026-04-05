import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const microLabelRef = useRef<HTMLSpanElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  // Load animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Green panel fade in
      tl.fromTo(
        panelRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.4 },
        0
      );

      // Image scale and fade
      tl.fromTo(
        imageRef.current,
        { scale: 1.08, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.7 },
        0.2
      );

      // Headline words stagger
      const words = headlineRef.current?.querySelectorAll('.word');
      if (words) {
        tl.fromTo(
          words,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.05, duration: 0.6 },
          0.6
        );
      }

      // Subline, micro label, CTA
      tl.fromTo(
        [sublineRef.current, microLabelRef.current, ctaRef.current],
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.5 },
        0.9
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set(panelRef.current, { x: 0, opacity: 1 });
            gsap.set(imageRef.current, { scale: 1, x: 0, opacity: 1 });
            gsap.set(headlineRef.current, { y: 0, opacity: 1 });
            gsap.set([sublineRef.current, microLabelRef.current, ctaRef.current], {
              y: 0,
              opacity: 1,
            });
          },
        },
      });

      // Green panel entrance + exit
      scrollTl.fromTo(
        panelRef.current,
        { x: '-12vw', opacity: 0.6 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );
      scrollTl.to(
        panelRef.current,
        { x: '-18vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      // Image entrance + exit
      scrollTl.fromTo(
        imageRef.current,
        { scale: 1.12, y: '8vh', opacity: 0 },
        { scale: 1, y: 0, opacity: 1, ease: 'none' },
        0
      );
      scrollTl.to(
        imageRef.current,
        { scale: 1.06, x: '-10vw', opacity: 0.2, ease: 'power2.in' },
        0.7
      );

      // Headline entrance + exit
      scrollTl.fromTo(
        headlineRef.current,
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.05
      );
      scrollTl.to(
        headlineRef.current,
        { y: '-8vh', opacity: 0.15, ease: 'power2.in' },
        0.7
      );

      // CTA entrance + exit
      scrollTl.fromTo(
        ctaRef.current,
        { y: '6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.1
      );
      scrollTl.to(ctaRef.current, { y: '6vh', opacity: 0, ease: 'power2.in' }, 0.7);

      // Subline and micro label
      scrollTl.fromTo(
        [sublineRef.current, microLabelRef.current],
        { y: '4vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.08
      );
      scrollTl.to(
        [sublineRef.current, microLabelRef.current],
        { opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToWork = () => {
    const element = document.getElementById('work');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-paper flex items-center justify-center"
    >
      {/* Green framing panel */}
      <div
        ref={panelRef}
        className="absolute left-[6vw] top-[10vh] w-[88vw] h-[80vh] bg-forest z-[1]"
      />

      {/* Hero image */}
      <img
        ref={imageRef}
        src="/hero_atrium.jpg"
        alt="Modern architectural atrium"
        className="absolute left-[10vw] top-[14vh] w-[80vw] h-[72vh] object-cover z-[2]"
      />

      {/* Micro label */}
      <span
        ref={microLabelRef}
        className="absolute right-[10vw] top-[12vh] z-[4] text-micro text-white/80"
      >
        PORTFOLIO 2026
      </span>

      {/* Headline */}
      <div
        ref={headlineRef}
        className="absolute left-[14vw] bottom-[22vh] z-[4]"
      >
        <h1 className="text-display text-white leading-[0.9]">
          <span className="word block text-[clamp(48px,8vw,140px)]">EGO</span>
          <span className="word block text-[clamp(32px,5vw,80px)] font-semibold mt-2">
            ARCHITECTURE
          </span>
        </h1>
      </div>

      {/* Subheadline */}
      <p
        ref={sublineRef}
        className="absolute left-[16vw] bottom-[14vh] z-[4] text-sm text-white/80 font-light tracking-wide"
      >
        Urbanism · Residential · Commercial · Restoration
      </p>

      {/* CTA */}
      <button
        ref={ctaRef}
        onClick={scrollToWork}
        className="absolute right-[10vw] bottom-[12vh] z-[4] cta-button text-white hover:text-white/80"
      >
        <span>Explore selected work</span>
        <ArrowDown className="w-4 h-4" />
      </button>
    </section>
  );
};

export default HeroSection;
