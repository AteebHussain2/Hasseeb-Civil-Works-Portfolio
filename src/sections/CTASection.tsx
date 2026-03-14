'use client';

import { motion } from 'framer-motion';
import { FaWhatsapp, FaPhone } from 'react-icons/fa';
import Image from 'next/image';

export default function CTASection() {
  return (
    <section style={{
      position: 'relative',
      padding: '6rem 0',
      overflow: 'hidden',
    }}>
      {/* Background image */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <Image
          src="/images/cta-bg.jpg"
          alt="Modern building"
          fill
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(10,15,30,0.96) 0%, rgba(10,15,30,0.85) 50%, rgba(10,15,30,0.96) 100%)',
        }} />
      </div>

      {/* Gold accent lines */}
      <div aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, var(--accent), transparent)', zIndex: 1 }} />
      <div aria-hidden="true" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, var(--accent), transparent)', zIndex: 1 }} />

      <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '1.5rem' }}>
            Start Your Project
          </div>

          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: 800,
            color: 'var(--text-primary)',
            marginBottom: '1.25rem',
            lineHeight: 1.2,
          }}>
            Ready to Build Your <span className="accent-text">Dream</span>?
          </h2>

          <p style={{
            fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
            color: 'var(--text-secondary)',
            lineHeight: 1.8,
            maxWidth: '560px',
            margin: '0 auto 2.5rem',
          }}>
            Contact us today for a free consultation and estimate. Our team is ready to turn your vision into a stunning reality.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.a
              href="#contact"
              className="btn btn-primary"
              style={{ fontSize: '1rem', padding: '1rem 2rem' }}
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              whileHover={{ scale: 1.04, boxShadow: '0 12px 32px rgba(245,158,11,0.4)' }}
              whileTap={{ scale: 0.98 }}
            >
              Get a Free Quote
            </motion.a>
            <motion.a
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ fontSize: '1rem', padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaWhatsapp size={18} style={{ color: '#25d366' }} />
              WhatsApp Us
            </motion.a>
            <motion.a
              href="tel:+923001234567"
              className="btn"
              style={{
                fontSize: '1rem', padding: '1rem 2rem',
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                background: 'transparent',
                border: '1px solid var(--border-muted)',
                color: 'var(--text-secondary)',
              }}
              whileHover={{ scale: 1.04, borderColor: 'var(--accent)', color: 'var(--accent)' } as any}
              whileTap={{ scale: 0.98 }}
            >
              <FaPhone size={14} />
              +92 300 1234567
            </motion.a>
          </div>

          {/* Trust signals */}
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border-subtle)' }}>
            {[
              '✓ Free Consultation',
              '✓ Transparent Pricing',
              '✓ On-Time Delivery',
              '✓ Quality Guaranteed',
            ].map((item) => (
              <span key={item} style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                <span style={{ color: 'var(--accent)' }}>{item.split(' ')[0]}</span> {item.slice(2)}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
