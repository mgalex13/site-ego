import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ProofSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const attributionRef = useRef<HTMLSpanElement>(null);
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

      // Quote words
      const words = quoteRef.current?.querySelectorAll('.word');
      if (words) {
        scrollTl.fromTo(
          words,
          { x: '10vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.03, ease: 'none' },
          0.1
        );
        scrollTl.to(
          words,
          { y: '-6vh', opacity: 0.2, stagger: 0.02, ease: 'power2.in' },
          0.7
        );
      }

      // Attribution
      scrollTl.fromTo(
        attributionRef.current,
        { opacity: 0 },
        { opacity: 1, ease: 'none' },
        0.18
      );
      scrollTl.to(attributionRef.current, { opacity: 0, ease: 'power2.in' }, 0.75);

      // Label
      scrollTl.fromTo(
        labelRef.current,
        { y: '-3vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.05
      );
      scrollTl.to(labelRef.current, { opacity: 0, ease: 'power2.in' }, 0.8);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pinned bg-forest">
      {/* Framed image */}
      <img
        ref={imageRef}
        src="/proof_kitchen.jpg"
        alt="Modern kitchen interior"
        className="absolute left-[10vw] top-[18vh] w-[52vw] h-[64vh] object-cover z-[2]"
      />

      {/* Label */}
      <span
        ref={labelRef}
        className="absolute right-[8vw] top-[10vh] z-[3] text-micro text-paper/65"
      >
        DELIVERY
      </span>

      {/* Quote */}
      <blockquote
        ref={quoteRef}
        className="absolute left-[68vw] top-[26vh] w-[26vw] z-[3] text-display text-paper leading-[1.1] text-[clamp(24px,2.8vw,42px)]"
      >
        <span className="word inline">"The </span>
        <span className="word inline">best </span>
        <span className="word inline">compliment </span>
        <span className="word inline">we </span>
        <span className="word inline">receive: </span>
        <span className="word inline">It </span>
        <span className="word inline">looks </span>
        <span className="word inline">exactly </span>
        <span className="word inline">like </span>
        <span className="word inline">the </span>
        <span className="word inline">drawings."</span>
      </blockquote>

      {/* Attribution */}
      <span
        ref={attributionRef}
        className="absolute left-[68vw] top-[62vh] z-[3] text-sm text-paper/70"
      >
        — EGO team
      </span>
    </section>
  );
};

export default ProofSection;
