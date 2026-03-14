'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import SectionHeading from '@/components/SectionHeading';
import company from '@/data/company.json';
import { FaAward, FaShieldAlt, FaUsers, FaLeaf } from 'react-icons/fa';

const certIcons = [FaShieldAlt, FaAward, FaUsers, FaLeaf];

export default function AboutSection() {
  return (
    <section id="about" className="section" style={{ background: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      {/* Dot pattern bg */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, opacity: 0.4,
        backgroundImage: 'radial-gradient(rgba(245,158,11,0.08) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
          gap: '4rem',
          alignItems: 'center',
        }}>
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            style={{ position: 'relative' }}
          >
            <div style={{
              position: 'relative',
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
              aspectRatio: '4/3',
              border: '1px solid var(--border-subtle)',
            }}>
              <Image
                src="/images/about.jpg"
                alt="Sufi Construction Services team at work"
                fill
                style={{ objectFit: 'cover' }}
                onError={(e) => {
                  const parent = (e.target as HTMLImageElement).parentElement;
                  if (parent) {
                    parent.style.background = 'linear-gradient(135deg, #1a2847, #0a0f1e)';
                    (e.target as HTMLImageElement).style.display = 'none';
                  }
                }}
              />
              <div className="img-overlay" style={{ background: 'linear-gradient(to top, rgba(10,15,30,0.5) 0%, transparent 60%)' }} />
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              style={{
                position: 'absolute',
                bottom: '-1.5rem',
                right: '-1.5rem',
                background: 'var(--accent)',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem 1.5rem',
                boxShadow: '0 8px 32px rgba(245,158,11,0.4)',
                textAlign: 'center',
              }}
            >
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem', fontWeight: 900, color: '#0a0f1e', lineHeight: 1 }}>
                {new Date().getFullYear() - company.founded}+
              </div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'rgba(10,15,30,0.7)', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '0.25rem' }}>
                Years of Excellence
              </div>
            </motion.div>

            {/* Decoration */}
            <div style={{
              position: 'absolute',
              top: '-1rem',
              left: '-1rem',
              width: '80px', height: '80px',
              border: '3px solid var(--accent)',
              borderRadius: 'var(--radius-md)',
              opacity: 0.3,
              zIndex: -1,
            }} />
          </motion.div>

          {/* Right: Content */}
          <div>
            <SectionHeading
              label="About Us"
              title="Building Excellence Since 2009"
              accentWord="Excellence"
              subtitle={company.description}
              align="left"
            />

            {/* Mission & Vision */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              {[
                { label: 'Our Mission', text: company.mission },
                { label: 'Our Vision', text: company.vision },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    borderLeft: '3px solid var(--accent)',
                    borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
                    padding: '1rem 1.25rem',
                  }}
                >
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                    {item.label}
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Certifications */}
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.875rem' }}>
                Certified & Recognized
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
                {company.certifications.map((cert, i) => {
                  const Icon = certIcons[i % certIcons.length];
                  return (
                    <motion.div
                      key={cert}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '0.5rem',
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '0.6rem 0.875rem',
                        fontSize: '0.75rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <Icon size={12} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                      {cert}
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              style={{ marginTop: '2rem' }}
            >
              <a href="#contact" className="btn btn-primary"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                Work With Us
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
