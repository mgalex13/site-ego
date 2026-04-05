import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CollaborationSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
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

      // Framed image entrance + exit
      scrollTl.fromTo(
        imageRef.current,
        { scale: 1.1, y: '12vh', opacity: 0 },
        { scale: 1, y: 0, opacity: 1, ease: 'none' },
        0
      );
      scrollTl.to(
        imageRef.current,
        { x: '-14vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      // Headline
      scrollTl.fromTo(
        headlineRef.current,
        { x: '10vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.1
      );
      scrollTl.to(
        headlineRef.current,
        { y: '-6vh', opacity: 0.2, ease: 'power2.in' },
        0.7
      );

      // Body
      scrollTl.fromTo(
        bodyRef.current,
        { y: '4vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.15
      );
      scrollTl.to(bodyRef.current, { opacity: 0.2, ease: 'power2.in' }, 0.72);

      // CTA
      scrollTl.fromTo(
        ctaRef.current,
        { opacity: 0 },
        { opacity: 1, ease: 'none' },
        0.18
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
    <section ref={sectionRef} className="section-pinned bg-forest">
      {/* Framed image */}
      <img
        ref={imageRef}
        src="/collab_concrete.jpg"
        alt="Concrete architectural interior"
        className="absolute left-[10vw] top-[18vh] w-[52vw] h-[64vh] object-cover z-[2]"
      />

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[68vw] top-[26vh] w-[26vw] z-[3] text-display text-paper leading-[0.95] text-[clamp(28px,3.2vw,52px)]"
      >
        <span className="block">LET'S BUILD</span>
        <span className="block">SOMETHING</span>
        <span className="block">SOLID</span>
      </h2>

      {/* Body */}
      <p
        ref={bodyRef}
        className="absolute left-[68vw] top-[54vh] w-[26vw] z-[3] text-base text-paper/80 leading-relaxed"
      >
        Tell us what you're making. We'll respond with a clear plan, timeline, and
        fee.
      </p>

      {/* CTA */}
      <button
        ref={ctaRef}
        onClick={scrollToContact}
        className="absolute left-[68vw] bottom-[12vh] z-[3] cta-button text-paper hover:text-paper/80"
      >
        <span>Start a project</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </section>
  );
};

export default CollaborationSection;
