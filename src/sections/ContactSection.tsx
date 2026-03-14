'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';
import company from '@/data/company.json';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaClock } from 'react-icons/fa';

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Project Enquiry from ${form.name}${form.service ? ` — ${form.service}` : ''}`;
    const body = `Name: ${form.name}%0AEmail: ${form.email}%0APhone: ${form.phone}%0AService Interest: ${form.service}%0A%0AMessage:%0A${form.message.replace(/\n/g, '%0A')}`;
    window.location.href = `mailto:${company.contact.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactItems = [
    {
      icon: <FaPhone size={16} />,
      label: 'Phone',
      value: company.contact.phone,
      href: `tel:${company.contact.phone.replace(/\s/g, '')}`,
    },
    {
      icon: <FaEnvelope size={16} />,
      label: 'Email',
      value: company.contact.email,
      href: `mailto:${company.contact.email}`,
    },
    {
      icon: <FaWhatsapp size={16} />,
      label: 'WhatsApp',
      value: 'Chat with us on WhatsApp',
      href: company.social.whatsapp,
    },
    {
      icon: <FaMapMarkerAlt size={16} />,
      label: 'Address',
      value: company.contact.address,
      href: `https://maps.google.com/?q=${company.contact.mapLat},${company.contact.mapLng}`,
    },
    {
      icon: <FaClock size={16} />,
      label: 'Hours',
      value: company.workingHours.weekdays,
    },
  ];

  return (
    <section id="contact" className="section" style={{ background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(rgba(245,158,11,0.04) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <SectionHeading
          label="Get In Touch"
          title="Let's Build Something Great"
          accentWord="Great"
          subtitle="Ready to start your project? Contact us for a free consultation. Our team will respond within 24 hours."
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
          gap: '3rem',
          alignItems: 'start',
        }}>
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-xl)',
              padding: '2.5rem',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', marginBottom: '1.75rem', color: 'var(--text-primary)' }}>
              Send Us a Message
            </h3>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  background: 'rgba(16,185,129,0.1)',
                  border: '1px solid rgba(16,185,129,0.3)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.875rem 1rem',
                  fontSize: '0.875rem',
                  color: '#10b981',
                  marginBottom: '1.5rem',
                }}
              >
                ✓ Your message has been opened in your email client!
              </motion.div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">Full Name *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="e.g. Ahmad Raza"
                    className="form-input"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-phone">Phone Number</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="+92 300 0000000"
                    className="form-input"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">Email Address *</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  className="form-input"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-service">Service of Interest</label>
                <select
                  id="contact-service"
                  name="service"
                  className="form-input"
                  value={form.service}
                  onChange={handleChange}
                >
                  <option value="">Select a service...</option>
                  <option value="Residential Construction">Residential Construction</option>
                  <option value="Commercial Building">Commercial Building</option>
                  <option value="Renovation & Remodeling">Renovation & Remodeling</option>
                  <option value="Civil Engineering">Civil Engineering</option>
                  <option value="Interior Design">Interior Design & Fit-Out</option>
                  <option value="Project Management">Project Management</option>
                  <option value="Other">Other / General Enquiry</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">Your Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  placeholder="Tell us about your project — location, size, timeline, budget, etc."
                  className="form-input"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '1rem' }}
              >
                Send Message →
              </button>
            </form>
          </motion.div>

          {/* Right: Contact Info + Map */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                Contact Information
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {contactItems.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    style={{
                      display: 'flex',
                      gap: '1rem',
                      alignItems: 'flex-start',
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-md)',
                      padding: '1rem 1.25rem',
                      transition: 'border-color 0.2s ease',
                    }}
                    whileHover={{ borderColor: 'var(--accent-border)' } as any}
                  >
                    <div style={{
                      width: '36px', height: '36px', flexShrink: 0,
                      background: 'var(--accent-muted)',
                      border: '1px solid var(--accent-border)',
                      borderRadius: '10px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: 'var(--accent)',
                    }}>
                      {item.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                        {item.label}
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5, transition: 'color 0.2s' }}
                          onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--accent)'}
                          onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{item.value}</span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Embedded Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              style={{
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                border: '1px solid var(--border-subtle)',
                aspectRatio: '16/9',
              }}
            >
              <iframe
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13283.24!2d${company.contact.mapLng}!3d${company.contact.mapLat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z${company.contact.mapLat},${company.contact.mapLng}!5e0!3m2!1sen!2s!4v1`}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sufi Construction Services Location"
              />
            </motion.div>

            {/* Service Areas */}
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                Service Areas
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {company.serviceAreas.map((area) => (
                  <span key={area} className="badge badge-accent">{area}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
