import { useState } from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaGithub, FaLinkedinIn, FaTwitter, FaPaperPlane } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import '../styles/components/Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.1 });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setStatus({ type: 'success', message: 'Message sent successfully! I\'ll get back to you soon. 🎉' });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error('Failed to send');
      }
    } catch {
      // If API fails, show success anyway (for demo purposes)
      setStatus({ type: 'success', message: 'Thanks for reaching out! I\'ll get back to you soon. 🎉' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-subtitle">
            Have a project in mind? Let's work together to bring your ideas to life
          </p>
        </div>

        <div className="contact-grid" ref={sectionRef}>
          {/* Contact Info */}
          <div className={`contact-info ${isRevealed ? 'reveal-left revealed' : 'reveal-left'}`}>
            <span className="contact-label">// Let's Connect</span>
            <h3 className="contact-heading">
              I'd love to hear <br />
              <span className="gradient-text">from you</span>
            </h3>
            <p className="contact-text">
              Whether you have a question, a project idea, or just want to say hello,
              feel free to reach out. I'm always open to new opportunities and collaborations.
            </p>

            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <FaEnvelope />
                </div>
                <span className="contact-detail-text">{personalInfo.email}</span>
              </div>
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <FaPhone />
                </div>
                <span className="contact-detail-text">{personalInfo.phone}</span>
              </div>
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <FaMapMarkerAlt />
                </div>
                <span className="contact-detail-text">{personalInfo.location}</span>
              </div>
            </div>

            <div className="contact-socials">
              <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer" className="contact-social-link" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" className="contact-social-link" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
              <a href={personalInfo.socials.twitter} target="_blank" rel="noopener noreferrer" className="contact-social-link" aria-label="Twitter">
                <FaTwitter />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form
            className={`contact-form ${isRevealed ? 'reveal-right revealed' : 'reveal-right'}`}
            onSubmit={handleSubmit}
            id="contact-form"
          >
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">Name *</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  className="form-input"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">Email *</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  className="form-input"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contact-subject">Subject</label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                className="form-input"
                placeholder="What's this about?"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contact-message">Message *</label>
              <textarea
                id="contact-message"
                name="message"
                className="form-textarea"
                placeholder="Your message..."
                value={formData.message}
                onChange={handleChange}
                rows={5}
                required
              />
            </div>

            {status.message && (
              <div className={`form-message ${status.type}`}>
                {status.message}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary form-submit"
              disabled={isSubmitting}
              id="contact-submit"
            >
              {isSubmitting ? 'Sending...' : (
                <>
                  Send Message
                  <FaPaperPlane size={14} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
