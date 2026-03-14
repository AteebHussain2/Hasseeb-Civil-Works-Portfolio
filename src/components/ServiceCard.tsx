'use client';

import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';
import { FaHome, FaBuilding, FaTools, FaHardHat, FaCouch, FaClipboardList } from 'react-icons/fa';
import type { Service } from '@/types';

const iconMap: Record<string, React.ReactNode> = {
  FaHome: <FaHome size={28} />,
  FaBuilding: <FaBuilding size={28} />,
  FaTools: <FaTools size={28} />,
  FaHardHat: <FaHardHat size={28} />,
  FaCouch: <FaCouch size={28} />,
  FaClipboardList: <FaClipboardList size={28} />,
};

interface ServiceCardProps {
  service: Service;
  index?: number;
}

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        transition: 'all var(--transition-base)',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'default',
      }}
      whileHover={{
        y: -6,
        borderColor: 'rgba(245,158,11,0.4)',
        boxShadow: '0 12px 40px rgba(245,158,11,0.12)',
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute',
        top: 0, right: 0,
        width: '150px', height: '150px',
        background: 'radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }} />

      {/* Icon */}
      <div style={{
        width: '64px', height: '64px',
        background: 'var(--accent-muted)',
        border: '1px solid var(--accent-border)',
        borderRadius: '16px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--accent)',
        flexShrink: 0,
      }}>
        {iconMap[service.icon] || <FaBuilding size={28} />}
      </div>

      {/* Title & Description */}
      <div>
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.2rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
          marginBottom: '0.6rem',
        }}>
          {service.title}
        </h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          {service.shortDescription}
        </p>
      </div>

      {/* Features */}
      <ul style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.4rem',
        listStyle: 'none',
        flex: 1,
      }}>
        {service.features.slice(0, 4).map((feat) => (
          <li
            key={feat}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}
          >
            <FaCheckCircle size={12} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            {feat}
          </li>
        ))}
      </ul>

      {/* Price Range */}
      <div style={{
        paddingTop: '1rem',
        borderTop: '1px solid var(--border-subtle)',
        fontSize: '0.78rem',
        color: 'var(--text-muted)',
      }}>
        <span style={{ color: 'var(--accent)', fontWeight: 600 }}>Starting from: </span>
        {service.priceRange}
      </div>
    </motion.div>
  );
}
