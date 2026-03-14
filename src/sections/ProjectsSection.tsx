'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';
import ProjectCard from '@/components/ProjectCard';
import projectsData from '@/data/projects.json';
import type { Project } from '@/types';

const projects = projectsData as Project[];

type Category = 'all' | 'residential' | 'commercial' | 'renovation' | 'infrastructure';

const filters: { value: Category; label: string }[] = [
  { value: 'all', label: 'All Projects' },
  { value: 'residential', label: 'Residential' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'renovation', label: 'Renovation' },
  { value: 'infrastructure', label: 'Infrastructure' },
];

export default function ProjectsSection() {
  const [active, setActive] = useState<Category>('all');

  const filtered = active === 'all' ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="section" style={{ background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden="true" style={{
        position: 'absolute',
        bottom: '-100px', left: '-100px',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(245,158,11,0.04) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <SectionHeading
          label="Our Portfolio"
          title="Featured Projects"
          accentWord="Projects"
          subtitle="Browse our portfolio of successfully delivered residential, commercial, renovation, and infrastructure projects across Pakistan."
        />

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginBottom: '2.5rem',
          }}
        >
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActive(filter.value)}
              style={{
                padding: '0.6rem 1.25rem',
                borderRadius: '100px',
                border: active === filter.value ? '1px solid var(--accent)' : '1px solid var(--border-muted)',
                background: active === filter.value ? 'var(--accent-muted)' : 'transparent',
                color: active === filter.value ? 'var(--accent)' : 'var(--text-secondary)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.85rem',
                fontWeight: active === filter.value ? 700 : 500,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap',
              }}
            >
              {filter.label}
              <span style={{
                marginLeft: '0.4rem',
                fontSize: '0.72rem',
                opacity: 0.7,
              }}>
                ({filter.value === 'all' ? projects.length : projects.filter(p => p.category === filter.value).length})
              </span>
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
              gap: '1.5rem',
            }}
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
            No projects found in this category.
          </div>
        )}
      </div>
    </section>
  );
}
