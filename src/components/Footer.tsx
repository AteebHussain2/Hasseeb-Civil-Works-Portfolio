'use client';

import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube, FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About Us' },
    { href: '#services', label: 'Services' },
    { href: '#projects', label: 'Projects' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#contact', label: 'Contact' },
  ];

  const services = [
    'Residential Construction',
    'Commercial Building',
    'Renovation & Remodeling',
    'Civil Engineering',
    'Interior Design',
    'Project Management',
  ];

  const socials = [
    { icon: <FaFacebook size={16} />, href: 'https://facebook.com/hasseebcivilworks', label: 'Facebook' },
    { icon: <FaInstagram size={16} />, href: 'https://instagram.com/hasseebcivilworks', label: 'Instagram' },
    { icon: <FaLinkedin size={16} />, href: 'https://linkedin.com/company/hasseebcivilworks', label: 'LinkedIn' },
    { icon: <FaYoutube size={16} />, href: 'https://youtube.com/@hasseebcivilworks', label: 'YouTube' },
    { icon: <FaWhatsapp size={16} />, href: 'https://wa.me/923001234567', label: 'WhatsApp' },
  ];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer style={{
      background: 'linear-gradient(180deg, var(--bg-secondary) 0%, #060b16 100%)',
      borderTop: '1px solid var(--border-subtle)',
      paddingTop: '5rem',
      paddingBottom: '0',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '3rem',
          paddingBottom: '4rem',
        }}>
          {/* Column 1: About */}
          <div style={{ maxWidth: '300px' }}>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{
                width: '42px', height: '42px',
                background: 'var(--accent)',
                borderRadius: '8px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.85rem', fontWeight: 900,
                color: '#0a0f1e',
                fontFamily: 'var(--font-heading)',
              }}>HCW</div>
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', lineHeight: 1.1 }}>
                  Sufi Construction Services
                </div>
                <div style={{ fontSize: '0.65rem', color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>
                  Est. 2009
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
              Building dreams into reality since 2009. Pakistan&apos;s trusted construction and civil engineering company delivering world-class projects.
            </p>

            {/* Social Links */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  style={{
                    width: '36px', height: '36px',
                    background: 'var(--accent-muted)',
                    border: '1px solid var(--accent-border)',
                    borderRadius: '8px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--accent)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'var(--accent)';
                    (e.currentTarget as HTMLElement).style.color = '#0a0f1e';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'var(--accent-muted)';
                    (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', marginBottom: '1.25rem', fontSize: '1rem' }}>
              Quick Links
            </h4>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {quickLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    textAlign: 'left', padding: '0.2rem 0',
                    fontSize: '0.875rem', color: 'var(--text-muted)',
                    transition: 'color 0.2s ease',
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    fontFamily: 'var(--font-body)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--accent)'}
                  onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'}
                >
                  <span style={{ color: 'var(--accent)', fontSize: '0.7rem' }}>▶</span>
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', marginBottom: '1.25rem', fontSize: '1rem' }}>
              Our Services
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {services.map((s) => (
                <div
                  key={s}
                  style={{
                    fontSize: '0.875rem', color: 'var(--text-muted)',
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    padding: '0.2rem 0',
                  }}
                >
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)', flexShrink: 0 }} />
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', marginBottom: '1.25rem', fontSize: '1rem' }}>
              Contact Info
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { icon: <FaMapMarkerAlt size={14} />, text: '123 Construction Ave, Blue Area, Islamabad, Pakistan' },
                { icon: <FaPhone size={14} />, text: '+92 300 1234567', href: 'tel:+923001234567' },
                { icon: <FaEnvelope size={14} />, text: 'student2ateeb.hussain@gmail.com', href: 'mailto:student2ateeb.hussain@gmail.com' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '28px', height: '28px', flexShrink: 0,
                    background: 'var(--accent-muted)',
                    border: '1px solid var(--accent-border)',
                    borderRadius: '6px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--accent)',
                    marginTop: '1px',
                  }}>
                    {item.icon}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6, transition: 'color 0.2s' }}
                      onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--accent)'}
                      onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'}
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{item.text}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Working Hours Badge */}
            <div style={{
              marginTop: '1.5rem',
              background: 'var(--accent-muted)',
              border: '1px solid var(--accent-border)',
              borderRadius: '8px',
              padding: '0.75rem 1rem',
            }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--accent)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
                Working Hours
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Mon – Sat: 8:00 AM – 6:00 PM</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Sunday: By Appointment</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid var(--border-subtle)',
          paddingBlock: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}>
          <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', margin: 0 }}>
            © {currentYear} Sufi Construction Services. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((item) => (
              <span
                key={item}
                style={{ fontSize: '0.8rem', color: 'var(--text-muted)', cursor: 'pointer', transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--accent)'}
                onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
