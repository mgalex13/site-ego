import { useEffect, useState } from 'react';

const slides = [
  { image: '/contact_office.jpg', label: 'Office', position: 'center 52%', portrait: false },
  { image: '/approach_meeting.jpg', label: 'Elena', position: 'center 9%', portrait: true },
  { image: '/collab_concrete.jpg', label: 'Alexandru', position: 'center 8%', portrait: true },
  { image: '/studio_workspace.jpg', label: 'Studio', position: 'center 40%', portrait: true },
];

const HeroSection = () => {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setPlaying(false);
    };
    preference.addEventListener('change', onChange);
    return () => preference.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => {
      if (!document.hidden) setActive(current => (current + 1) % slides.length);
    }, 8500);
    return () => window.clearInterval(interval);
  }, [playing, active]);

  return (
    <section id="home" className="hero-stage" aria-label="EGO Architecture">
      <div className="hero-background" aria-hidden="true">
        {slides.map((slide, index) => (
          <div
            key={slide.image}
            className={`hero-slide${active === index ? ' is-active' : ''}${slide.portrait ? ' is-portrait' : ''}`}
          >
            <img
              src={slide.image}
              alt=""
              style={{ objectPosition: slide.position }}
              fetchPriority={index === 0 ? 'high' : 'low'}
            />
          </div>
        ))}
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-inner site-container">
        <div className="hero-content">
          <h1 className="hero-identity">
            <img src="/arc-ego.svg" alt="" width="300" height="197" fetchPriority="high" />
            <span className="sr-only">EGO Architecture</span>
          </h1>
          <div className="hero-text">
            <p className="hero-lead">Architecture &amp; urban planning</p>
            <p className="hero-location">Bucharest, Romania</p>
            <a className="hero-link" href="#work">Selected work <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="hero-bottom">
          <a className="hero-studio-link" href="#studio">Our studio <span aria-hidden="true">↗</span></a>
          <div className="hero-slider-controls" role="group" aria-label="Background slideshow">
            <div className="hero-slider-dots">
              {slides.map((slide, index) => (
                <button
                  key={slide.image}
                  type="button"
                  className={active === index ? 'is-selected' : ''}
                  aria-label={`Show ${slide.label} photo`}
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                />
              ))}
            </div>
            <button type="button" className="hero-pause" aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlaying(value => !value)}>
              {playing ? <span aria-hidden="true">Ⅱ</span> : <span aria-hidden="true">▶</span>}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
export default HeroSection;
