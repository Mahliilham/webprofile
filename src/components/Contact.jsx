import React, { useState } from 'react';
import { 
  Send, 
  Mail, 
  MapPin, 
  Copy, 
  Check, 
  Sparkles, 
  MessageSquare,
  Clock
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './SocialIcons';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';

export default function Contact({ onShowToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.socials.email);
    setCopiedEmail(true);
    onShowToast?.('Email address copied to clipboard!', 'success');
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name';
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) errs.subject = 'Please enter a subject';
    if (!formData.message.trim()) {
      errs.message = 'Please enter your message';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate asynchronous sending
    setTimeout(() => {
      setIsSubmitting(false);
      
      // Trigger festive confetti explosion!
      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.65 }
        });
      } catch (err) {
        console.log('Confetti error:', err);
      }

      onShowToast?.('Message dispatched successfully! I will get back to you shortly.', 'success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    }, 1000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-tag">
            <MessageSquare size={14} />
            <span>Get in Touch</span>
          </div>
          <h2 className="section-title">
            Let's Build Something <span className="text-gradient-cyber">Extraordinary</span>
          </h2>
          <p className="section-subtitle">
            Have an ambitious project, freelance opportunity, or frontend role in mind? Drop a line and let's bring it to reality.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left: Contact Info Card */}
          <div className="glass-panel contact-info-card">
            <h3 className="contact-info-title">Direct Channels</h3>
            <p className="contact-info-desc">
              I am currently open to full-time remote engineering roles, high-impact contract work, and UI architecture consulting.
            </p>

            <div className="contact-quick-items">
              {/* Email */}
              <div className="quick-item">
                <div className="quick-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="quick-label">Email Address</div>
                  <div className="quick-value">{personalInfo.socials.email}</div>
                  <button onClick={handleCopyEmail} className="copy-email-btn">
                    {copiedEmail ? <Check size={13} color="#10b981" /> : <Copy size={13} />}
                    <span>{copiedEmail ? 'Copied to clipboard' : 'Copy email'}</span>
                  </button>
                </div>
              </div>

              {/* Location */}
              <div className="quick-item">
                <div className="quick-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="quick-label">Location & Timezone</div>
                  <div className="quick-value">{personalInfo.location} (GMT+7)</div>
                </div>
              </div>

              {/* Availability */}
              <div className="quick-item">
                <div className="quick-icon">
                  <Clock size={20} />
                </div>
                <div>
                  <div className="quick-label">Availability</div>
                  <div className="quick-value" style={{ color: 'var(--accent-emerald)' }}>
                    Immediate / Open for proposals
                  </div>
                </div>
              </div>
            </div>

            {/* Social profiles */}
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                Connect on Social Networks
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon-btn"
                  aria-label="GitHub"
                >
                  <GithubIcon size={18} />
                </a>
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon-btn"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={18} />
                </a>
                <a
                  href={personalInfo.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon-btn"
                  aria-label="Instagram"
                >
                  <InstagramIcon size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="glass-panel contact-form-panel">
            <form onSubmit={handleSubmit} noValidate>
              {/* Name Field */}
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">Your Full Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="e.g. Alex Rivera"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                {errors.name && <span className="form-error-msg">{errors.name}</span>}
              </div>

              {/* Email Field */}
              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="alex@company.com"
                  className="form-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                {errors.email && <span className="form-error-msg">{errors.email}</span>}
              </div>

              {/* Subject Field */}
              <div className="form-group">
                <label className="form-label" htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Project inquiry / Full-time frontend opportunity"
                  className="form-input"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
                {errors.subject && <span className="form-error-msg">{errors.subject}</span>}
              </div>

              {/* Message Field */}
              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows="4"
                  placeholder="Tell me about your project goals, scope, and timeline..."
                  className="form-textarea"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
                {errors.message && <span className="form-error-msg">{errors.message}</span>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '0.75rem' }}
              >
                {isSubmitting ? (
                  <span>Transmitting Message...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
