import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Mail, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=140%',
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

      // Form fields stagger
      const fields = formRef.current?.querySelectorAll('.form-field');
      if (fields) {
        scrollTl.fromTo(
          fields,
          { y: '4vh', opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.06, ease: 'none' },
          0.1
        );
        scrollTl.to(fields, { opacity: 0.2, stagger: 0.02, ease: 'power2.in' }, 0.7);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', projectType: '', message: '' });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section ref={sectionRef} id="contact" className="section-pinned bg-paper">
      {/* Left green panel */}
      <div
        ref={panelRef}
        className="absolute left-0 top-0 w-[45vw] h-full bg-forest z-[1]"
      />

      {/* Right image */}
      <img
        ref={imageRef}
        src="/contact_office.jpg"
        alt="Modern office interior"
        className="absolute right-0 top-0 w-[55vw] h-full object-cover z-[2]"
      />

      {/* Form container */}
      <div className="absolute left-[6vw] top-[14vh] w-[34vw] z-[3]">
        <h2 className="text-display text-paper text-[clamp(28px,3.5vw,56px)] mb-2">
          START A PROJECT
        </h2>
        <p className="text-sm text-paper/70 mb-8">
          We usually reply within two business days.
        </p>

        {isSubmitted ? (
          <div className="bg-paper/10 p-6 text-paper">
            <p className="font-medium mb-2">Thank you for reaching out!</p>
            <p className="text-sm text-paper/70">
              We'll review your project and get back to you soon.
            </p>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
            <div className="form-field">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-field">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-field">
              <select
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                required
                className="form-input appearance-none cursor-pointer"
              >
                <option value="" disabled>
                  Project type
                </option>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="restoration">Restoration</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-field">
              <textarea
                name="message"
                placeholder="Tell us about your project"
                value={formData.message}
                onChange={handleChange}
                rows={3}
                required
                className="form-input resize-none"
              />
            </div>

            <div className="form-field pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 bg-paper text-forest text-xs uppercase tracking-widest font-medium hover:bg-paper/90 transition-colors"
              >
                <span>Send inquiry</span>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* Direct contact */}
        <div className="mt-10 pt-6 border-t border-white/20">
          <p className="text-micro text-paper/50 mb-4">OR REACH US DIRECTLY</p>
          <div className="space-y-3">
            <a
              href="mailto:hello@egoarchitecture.ro"
              className="flex items-center gap-3 text-sm text-paper/80 hover:text-paper transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>hello@egoarchitecture.ro</span>
            </a>
            <a
              href="tel:+40760865500"
              className="flex items-center gap-3 text-sm text-paper/80 hover:text-paper transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>+40 760 865 500</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
