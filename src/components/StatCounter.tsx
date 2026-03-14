'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';

interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  duration?: number;
}

export default function StatCounter({
  value,
  suffix = '',
  label,
  description,
  icon,
  duration = 2000,
}: StatCounterProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    if (inView && !hasStarted) {
      setHasStarted(true);
      const start = Date.now();
      const animate = () => {
        const elapsed = Date.now() - start;
        const progress = Math.min(elapsed / duration, 1);
        // easeOutExpo
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setCount(Math.floor(eased * value));
        if (progress < 1) {
          frameRef.current = requestAnimationFrame(animate);
        } else {
          setCount(value);
        }
      };
      frameRef.current = requestAnimationFrame(animate);
    }
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [inView, hasStarted, value, duration]);

  return (
    <div
      ref={ref}
      style={{
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
      }}
    >
      {icon && (
        <div style={{
          width: '56px', height: '56px',
          background: 'var(--accent-muted)',
          border: '1px solid var(--accent-border)',
          borderRadius: '14px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--accent)',
          fontSize: '1.35rem',
          marginBottom: '0.25rem',
        }}>
          {icon}
        </div>
      )}
      <div style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
        fontWeight: 800,
        color: 'var(--text-primary)',
        lineHeight: 1,
        letterSpacing: '-0.02em',
      }}>
        {count}<span style={{ color: 'var(--accent)' }}>{suffix}</span>
      </div>
      <div style={{
        fontSize: '1rem',
        fontWeight: 600,
        color: 'var(--text-primary)',
        letterSpacing: '0.01em',
      }}>
        {label}
      </div>
      {description && (
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', maxWidth: '160px', lineHeight: 1.5 }}>
          {description}
        </div>
      )}
    </div>
  );
}
