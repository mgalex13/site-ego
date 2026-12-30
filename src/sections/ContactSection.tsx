import { useState } from 'react';
import type { FormEvent } from 'react';

const ContactSection = () => {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => body.append(key, String(value)));
    setStatus('sending');
    try {
      if (import.meta.env.DEV) throw new Error('Form is unavailable in development');
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="site-container section-block contact-section">
      <div className="contact-details">
        <h2>Contact</h2>
        <p>For project enquiries and collaborations.</p>
        <address>
          <a href="mailto:gogeane@yahoo.com">gogeane@yahoo.com</a>
          <a href="tel:+40760865500">+40 760 865 500</a>
          <span>Calea Moșilor 88<br/>București, România</span>
        </address>
      </div>
      <form name="Contact" method="POST" onSubmit={handleSubmit} className="contact-form">
        <input type="hidden" name="form-name" value="Contact" />
        <p hidden><label>Leave blank <input name="bot-field" /></label></p>
        <label>Name <input name="name" autoComplete="name" required /></label>
        <label>Email <input type="email" name="email" autoComplete="email" required /></label>
        <label>Phone (optional) <input type="tel" name="phone" autoComplete="tel" /></label>
        <label>Project type
          <select name="service" required defaultValue="">
            <option value="" disabled>Select a project type</option>
            <option value="urbanism">Urbanism</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
            <option value="restoration">Restoration</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label>Message <textarea name="message" rows={4} required /></label>
        <button className="send-button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
        <p role="status" className="form-status">
          {status === 'success' && 'Thank you. Your enquiry has been submitted.'}
          {status === 'error' && 'Unable to send the enquiry. Please try again or email us directly.'}
        </p>
      </form>
    </section>
  );
};
export default ContactSection;
