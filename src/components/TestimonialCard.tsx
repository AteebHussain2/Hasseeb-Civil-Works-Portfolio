'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import type { Testimonial } from '@/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
  index?: number;
}

export default function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        position: 'relative',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      {/* Background accent */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '3px',
        background: 'linear-gradient(90deg, var(--accent), var(--accent-dark))',
      }} />

      {/* Quote icon */}
      <FaQuoteLeft size={28} style={{ color: 'var(--accent)', opacity: 0.6 }} />

      {/* Stars */}
      <div style={{ display: 'flex', gap: '3px' }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <FaStar
            key={i}
            size={14}
            style={{ color: i < testimonial.rating ? 'var(--accent)' : 'var(--border-muted)' }}
          />
        ))}
      </div>

      {/* Quote Text */}
      <p style={{
        fontSize: '0.92rem',
        color: 'var(--text-secondary)',
        lineHeight: 1.8,
        fontStyle: 'italic',
        flex: 1,
      }}>
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      {/* Project type badge */}
      <span className="badge badge-accent" style={{ alignSelf: 'flex-start', fontSize: '0.7rem' }}>
        {testimonial.projectType}
      </span>

      {/* Client Info */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.875rem',
        paddingTop: '1rem',
        borderTop: '1px solid var(--border-subtle)',
      }}>
        <div style={{
          width: '44px', height: '44px',
          borderRadius: '50%',
          overflow: 'hidden',
          flexShrink: 0,
          border: '2px solid var(--accent-border)',
          background: 'var(--bg-card-hover)',
          position: 'relative',
        }}>
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            fill
            style={{ objectFit: 'cover' }}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent) {
                parent.style.background = 'var(--accent-muted)';
                parent.style.display = 'flex';
                parent.style.alignItems = 'center';
                parent.style.justifyContent = 'center';
                parent.innerHTML = `<span style="color:var(--accent);font-weight:700;font-size:1rem;">${testimonial.name.charAt(0)}</span>`;
              }
            }}
          />
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.2 }}>
            {testimonial.name}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            {testimonial.role}, {testimonial.company}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
