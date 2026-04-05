import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ApproachSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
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

      // Green panel entrance + exit
      scrollTl.fromTo(
        panelRef.current,
        { x: '-50vw', opacity: 0.7 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );
      scrollTl.to(
        panelRef.current,
        { x: '-18vw', opacity: 0.3, ease: 'power2.in' },
        0.7
      );

      // Right image entrance + exit
      scrollTl.fromTo(
        imageRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );
      scrollTl.to(
        imageRef.current,
        { x: '18vw', opacity: 0.25, ease: 'power2.in' },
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
        { y: '-6vh', opacity: 0.2, ease: 'power2.in' },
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

  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} className="section-pinned bg-paper">
      {/* Left green panel */}
      <div
        ref={panelRef}
        className="absolute left-0 top-0 w-[45vw] h-full bg-forest z-[1]"
      />

      {/* Right image */}
      <img
        ref={imageRef}
        src="/approach_meeting.jpg"
        alt="Team meeting with architectural models"
        className="absolute right-0 top-0 w-[55vw] h-full object-cover z-[2]"
      />

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[6vw] top-[16vh] w-[36vw] z-[3] text-display text-paper leading-[0.95] text-[clamp(32px,4vw,64px)]"
      >
        <span className="block">DESIGN</span>
        <span className="block">WITHIN</span>
        <span className="block">CONSTRAINTS</span>
      </h2>

      {/* Body */}
      <p
        ref={bodyRef}
        className="absolute left-[6vw] top-[48vh] w-[32vw] z-[3] text-base text-paper/80 leading-relaxed"
      >
        Budget, timeline, site rules. We turn limits into structure—and structure
        into character.
      </p>

      {/* CTA */}
      <button
        ref={ctaRef}
        onClick={scrollToServices}
        className="absolute left-[6vw] bottom-[12vh] z-[3] cta-button text-paper hover:text-paper/80"
      >
        <span>See how we work</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </section>
  );
};

export default ApproachSection;
