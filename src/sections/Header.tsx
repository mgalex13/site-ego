import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Header = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show header after scrolling past hero
    ScrollTrigger.create({
      trigger: document.body,
      start: '100vh top',
      onEnter: () => setIsVisible(true),
      onLeaveBack: () => setIsVisible(false),
    });

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.vars.trigger === document.body) st.kill();
      });
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-500 ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-full pointer-events-none'
      }`}
    >
      <div className="bg-paper/90 backdrop-blur-sm border-b border-foreground/5">
        <div className="flex items-center justify-between px-6 lg:px-12 py-4">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-display font-bold text-lg tracking-tight text-forest hover:text-forest-light transition-colors"
          >
            ARCH EGO
          </button>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('work')}
              className="nav-link"
            >
              Work
            </button>
            <button
              onClick={() => scrollToSection('studio')}
              className="nav-link"
            >
              Studio
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="nav-link"
            >
              Contact
            </button>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => scrollToSection('contact')}
            className="md:hidden text-xs uppercase tracking-widest font-medium text-forest"
          >
            Menu
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
