'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const categoryColors: Record<string, string> = {
    residential: '#10b981',
    commercial: '#3b82f6',
    renovation: '#f59e0b',
    infrastructure: '#8b5cf6',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      whileHover={{ y: -8 }}
      style={{
        position: 'relative',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        cursor: 'pointer',
        height: '320px',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent-border)';
        (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-card-hover)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)';
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
      }}
    >
      {/* Image */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          style={{ objectFit: 'cover', transition: 'transform 0.6s ease' }}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://placehold.co/600x400/1a2847/f59e0b?text=' + encodeURIComponent(project.title);
          }}
        />
        {/* Gradient Overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(10,15,30,0.98) 0%, rgba(10,15,30,0.5) 50%, rgba(10,15,30,0.1) 100%)',
          transition: 'background 0.3s ease',
        }} className="card-overlay" />
      </div>

      {/* Category Badge */}
      <div style={{ position: 'absolute', top: '1rem', left: '1rem', zIndex: 2 }}>
        <span
          className="badge"
          style={{
            background: `${categoryColors[project.category] || '#f59e0b'}22`,
            color: categoryColors[project.category] || '#f59e0b',
            border: `1px solid ${categoryColors[project.category] || '#f59e0b'}44`,
            textTransform: 'capitalize',
          }}
        >
          {project.category}
        </span>
      </div>

      {/* Status Badge */}
      {project.status === 'ongoing' && (
        <div style={{ position: 'absolute', top: '1rem', right: '1rem', zIndex: 2 }}>
          <span className="badge badge-accent">Ongoing</span>
        </div>
      )}

      {/* Content */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '1.5rem',
        zIndex: 2,
      }}>
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.15rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
          marginBottom: '0.5rem',
          lineHeight: 1.3,
        }}>
          {project.title}
        </h3>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.75rem' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <FaMapMarkerAlt size={10} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            {project.location}
          </span>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <FaCalendarAlt size={10} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            {project.year}
          </span>
        </div>

        <p style={{
          fontSize: '0.82rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.6,
          opacity: 0,
          transform: 'translateY(10px)',
          transition: 'all 0.3s ease',
          maxHeight: '0',
          overflow: 'hidden',
        }} className="card-desc">
          {project.shortDescription}
        </p>

        {/* Area & Value */}
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 600 }}>{project.area}</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>·</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 600 }}>{project.value}</span>
        </div>
      </div>

      <style>{`
        .project-card:hover .card-desc {
          opacity: 1 !important;
          transform: translateY(0) !important;
          max-height: 80px !important;
        }
      `}</style>
    </motion.div>
  );
}
