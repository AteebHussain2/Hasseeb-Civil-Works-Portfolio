'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { FaPlayCircle, FaChevronDown } from 'react-icons/fa';

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={ref}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Parallax Background */}
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="hero-bg"
      >
        <Image
          src="/images/hero-bg.jpg"
          alt="Construction site"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      </motion.div>

      {/* Overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(10,15,30,0.92) 0%, rgba(10,15,30,0.65) 50%, rgba(10,15,30,0.85) 100%)',
        zIndex: 1,
      }} />

      {/* Grid Pattern */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, zIndex: 1,
        backgroundImage: 'linear-gradient(rgba(148,163,184,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.04) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Content */}
      <motion.div
        style={{ opacity, position: 'relative', zIndex: 2, width: '100%' }}
        className="container"
      >
        <div style={{ maxWidth: '760px', paddingTop: '6rem', paddingBottom: '4rem' }}>

          {/* Label */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="section-label"
            style={{ marginBottom: '1.5rem' }}
          >
            Pakistan&apos;s Trusted Construction Company
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            style={{ marginBottom: '1.5rem', fontWeight: 800 }}
          >
            Building{' '}
            <span className="gradient-text">Dreams</span>{' '}
            Into
            <br className="desktop-only" />
            {' '}Reality
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.2rem)',
              color: 'var(--text-secondary)',
              lineHeight: 1.8,
              marginBottom: '2.5rem',
              maxWidth: '580px',
            }}
          >
            Sufi Construction Services delivers exceptional construction and civil engineering solutions — from luxury homes to landmark infrastructure. Quality, precision, and excellence in every project.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
          >
            <button onClick={() => handleScroll('projects')} className="btn btn-primary" style={{ fontSize: '1rem', padding: '1rem 2rem' }}>
              View Our Projects
            </button>
            <button onClick={() => handleScroll('contact')} className="btn btn-secondary" style={{ fontSize: '1rem', padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaPlayCircle size={16} style={{ color: 'var(--accent)' }} />
              Get a Free Quote
            </button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            style={{
              display: 'flex',
              gap: '2rem',
              marginTop: '3.5rem',
              flexWrap: 'wrap',
            }}
          >
            {[
              { value: '100000+', label: 'Projects Done' },
              { value: '50+', label: 'Years Experience' },
              { value: '200+', label: 'Happy Clients' },
            ].map((stat) => (
              <div key={stat.label} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '1px', height: '36px', background: 'var(--accent)', opacity: 0.5 }} />
                <div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent)', lineHeight: 1 }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase', fontWeight: 600 }}>
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={() => handleScroll('about')}
        style={{
          position: 'absolute', bottom: '2rem', left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 3,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
        }}
      >
        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <FaChevronDown size={16} style={{ color: 'var(--accent)' }} />
        </motion.div>
      </motion.button>

      <style>{`
        .hero-bg {
          position: absolute;
          inset: 0;
          will-change: transform;
        }
        .desktop-only { display: none; }
        @media (min-width: 640px) { .desktop-only { display: block; } }
      `}</style>
    </section>
  );
}
