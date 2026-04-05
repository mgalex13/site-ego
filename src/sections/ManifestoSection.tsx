import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ManifestoSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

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
        { x: '-18vw', opacity: 0.25, ease: 'power2.in' },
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

      // Headline words
      const words = headlineRef.current?.querySelectorAll('.word');
      if (words) {
        scrollTl.fromTo(
          words,
          { y: '12vh', opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.04, ease: 'none' },
          0.08
        );
        scrollTl.to(
          words,
          { y: '-6vh', opacity: 0.2, stagger: 0.02, ease: 'power2.in' },
          0.7
        );
      }

      // Body text
      scrollTl.fromTo(
        bodyRef.current,
        { y: '6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.12
      );
      scrollTl.to(bodyRef.current, { opacity: 0.2, ease: 'power2.in' }, 0.7);

      // Label
      scrollTl.fromTo(
        labelRef.current,
        { y: '3vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.15
      );
      scrollTl.to(labelRef.current, { opacity: 0, ease: 'power2.in' }, 0.75);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-paper"
    >
      {/* Left image */}
      <img
        ref={imageRef}
        src="/manifesto_stairs.jpg"
        alt="Minimal concrete staircase"
        className="absolute left-0 top-0 w-[62vw] h-full object-cover z-[2]"
      />

      {/* Right green panel */}
      <div
        ref={panelRef}
        className="absolute right-0 top-0 w-[38vw] h-full bg-forest z-[1]"
      />

      {/* Headline on green panel */}
      <h2
        ref={headlineRef}
        className="absolute left-[66vw] top-[18vh] w-[30vw] z-[3] text-display text-paper leading-[0.95] text-[clamp(36px,4.5vw,72px)]"
      >
        <span className="word block">FORM</span>
        <span className="word block">FOLLOWS</span>
        <span className="word block">FEELING</span>
      </h2>

      {/* Body copy */}
      <p
        ref={bodyRef}
        className="absolute left-[66vw] top-[50vh] w-[26vw] z-[3] text-base text-paper/80 leading-relaxed"
      >
        We design spaces that look beautiful and live better—clean lines, honest
        materials, and light that changes with the day.
      </p>

      {/* Small label */}
      <span
        ref={labelRef}
        className="absolute left-[4vw] bottom-[6vh] z-[4] text-micro text-white/70"
      >
        EGO Architecture · Bucharest
      </span>
    </section>
  );
};

export default ManifestoSection;
