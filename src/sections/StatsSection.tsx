'use client';

import { motion } from 'framer-motion';
import StatCounter from '@/components/StatCounter';
import statsData from '@/data/stats.json';
import type { Stat } from '@/types';
import { FaProjectDiagram, FaCalendarAlt, FaSmile, FaUsers } from 'react-icons/fa';

const stats = statsData as Stat[];

const iconMap: Record<string, React.ReactNode> = {
  FaProjectDiagram: <FaProjectDiagram size={22} />,
  FaCalendarAlt: <FaCalendarAlt size={22} />,
  FaSmile: <FaSmile size={22} />,
  FaUsers: <FaUsers size={22} />,
};

export default function StatsSection() {
  return (
    <section
      style={{
        background: 'var(--bg-primary)',
        padding: '5rem 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative golden line */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
      }} />
      <div style={{
        position: 'absolute',
        bottom: 0, left: 0, right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
      }} />

      {/* BG glow */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px', height: '300px',
        background: 'radial-gradient(ellipse, rgba(245,158,11,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <div className="section-label" style={{ justifyContent: 'center' }}>
            Our Achievements
          </div>
          <h2 className="section-title" style={{ margin: '0.75rem 0 0' }}>
            Numbers That Speak for <span className="accent-text">Themselves</span>
          </h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
        }}>
          {stats.map((stat, i) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-lg)',
                padding: '2rem 1.5rem',
                transition: 'all 0.3s ease',
              }}
              whileHover={{
                borderColor: 'var(--accent-border)',
                boxShadow: '0 8px 32px rgba(245,158,11,0.12)',
              }}
            >
              <StatCounter
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                description={stat.description}
                icon={iconMap[stat.icon] || <FaProjectDiagram size={22} />}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
