'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface SectionHeadingProps {
  label?: string;
  title: string;
  accentWord?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export default function SectionHeading({
  label,
  title,
  accentWord,
  subtitle,
  align = 'center',
  light = false,
}: SectionHeadingProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const textAlign = align === 'center' ? 'center' : 'left';
  const alignItems = align === 'center' ? 'center' : 'flex-start';

  // Replace accentWord in title
  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) {
      return <span>{title}</span>;
    }
    const parts = title.split(accentWord);
    return (
      <>
        {parts[0]}
        <span className="accent-text">{accentWord}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <div
      ref={ref}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems,
        textAlign,
        marginBottom: '3.5rem',
      }}
    >
      {label && (
        <motion.div
          initial={{ opacity: 0, x: align === 'center' ? 0 : -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="section-label"
          style={{ justifyContent: alignItems }}
        >
          {label}
        </motion.div>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="section-title"
        style={{
          color: light ? '#0a0f1e' : 'var(--text-primary)',
        }}
      >
        {renderTitle()}
      </motion.h2>

      {/* Accent Rule */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        animate={inView ? { width: '60px', opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        style={{
          height: '3px',
          background: 'linear-gradient(90deg, var(--accent), var(--accent-dark))',
          borderRadius: '2px',
          marginBottom: subtitle ? '1.25rem' : '0',
          alignSelf: align === 'center' ? 'center' : 'flex-start',
        }}
      />

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="section-subtitle"
          style={{
            color: light ? 'rgba(10,15,30,0.7)' : 'var(--text-secondary)',
          }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
