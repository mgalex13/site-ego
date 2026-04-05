import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Linkedin, Instagram, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        footerRef.current,
        { y: '3vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer ref={footerRef} className="relative bg-paper border-t border-foreground/10">
      <div className="px-[6vw] py-[8vh]">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Company info */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-2xl text-forest mb-4">
              EGO Architecture
            </h3>
            <address className="not-italic text-sm text-foreground/70 leading-relaxed space-y-1">
              <p>Calea Moșilor 88</p>
              <p>București, România</p>
            </address>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-micro text-foreground/50 mb-4">NAVIGATION</p>
            <nav className="space-y-2">
              <button
                onClick={() => scrollToSection('work')}
                className="block text-sm text-foreground/70 hover:text-forest transition-colors"
              >
                Work
              </button>
              <button
                onClick={() => scrollToSection('studio')}
                className="block text-sm text-foreground/70 hover:text-forest transition-colors"
              >
                Studio
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="block text-sm text-foreground/70 hover:text-forest transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block text-sm text-foreground/70 hover:text-forest transition-colors"
              >
                Contact
              </button>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <p className="text-micro text-foreground/50 mb-4">LEGAL</p>
            <div className="font-mono text-xs text-foreground/60 space-y-1">
              <p>CUI: 50331965</p>
              <p>Nr. Reg. Com.: J02/1033/2024</p>
              <p className="pt-2">
                <button
                  onClick={scrollToTop}
                  className="inline-flex items-center gap-1 text-forest hover:underline"
                >
                  <span>Back to top</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-foreground/50">
            © {new Date().getFullYear()} EGO Architecture SRL. All rights reserved.
          </p>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center border border-foreground/20 text-foreground/60 hover:border-forest hover:text-forest transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 flex items-center justify-center border border-foreground/20 text-foreground/60 hover:border-forest hover:text-forest transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
