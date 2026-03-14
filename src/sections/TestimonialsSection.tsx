'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';
import TestimonialCard from '@/components/TestimonialCard';
import testimonialsData from '@/data/testimonials.json';
import type { Testimonial } from '@/types';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const testimonials = testimonialsData as Testimonial[];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const visibleCount = 3;
  const totalSlides = Math.ceil(testimonials.length / visibleCount);

  const visible = testimonials.slice(current * visibleCount, current * visibleCount + visibleCount);

  const next = () => setCurrent((c) => (c + 1) % totalSlides);
  const prev = () => setCurrent((c) => (c - 1 + totalSlides) % totalSlides);

  useEffect(() => {
    if (auto) {
      timerRef.current = setInterval(next, 5000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, current]);

  return (
    <section id="testimonials" className="section" style={{ background: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      {/* BG decoration */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(148,163,184,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.03) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <SectionHeading
          label="Client Testimonials"
          title="What Our Clients Say"
          accentWord="Clients"
          subtitle="Don't just take our word for it — hear from the clients who have trusted us with their most important construction projects."
        />

        {/* Carousel */}
        <div
          onMouseEnter={() => setAuto(false)}
          onMouseLeave={() => setAuto(true)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                gap: '1.5rem',
                marginBottom: '2.5rem',
              }}
            >
              {visible.map((t, i) => (
                <TestimonialCard key={t.id} testimonial={t} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
            <button
              onClick={prev}
              style={{
                width: '40px', height: '40px',
                borderRadius: '50%',
                border: '1px solid var(--border-muted)',
                background: 'var(--bg-card)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                color: 'var(--text-secondary)',
                transition: 'all 0.2s ease',
              }}
              aria-label="Previous"
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'; (e.currentTarget as HTMLElement).style.color = 'var(--accent)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-muted)'; (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'; }}
            >
              <FaChevronLeft size={14} />
            </button>

            {/* Dots */}
            {Array.from({ length: totalSlides }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                style={{
                  width: i === current ? '24px' : '8px',
                  height: '8px',
                  borderRadius: '4px',
                  border: 'none',
                  background: i === current ? 'var(--accent)' : 'var(--border-muted)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  padding: 0,
                }}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}

            <button
              onClick={next}
              style={{
                width: '40px', height: '40px',
                borderRadius: '50%',
                border: '1px solid var(--border-muted)',
                background: 'var(--bg-card)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                color: 'var(--text-secondary)',
                transition: 'all 0.2s ease',
              }}
              aria-label="Next"
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'; (e.currentTarget as HTMLElement).style.color = 'var(--accent)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-muted)'; (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'; }}
            >
              <FaChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
