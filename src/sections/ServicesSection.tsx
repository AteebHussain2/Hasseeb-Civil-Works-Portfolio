'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import servicesData from '@/data/services.json';
import type { Service } from '@/types';

const services = servicesData as Service[];

export default function ServicesSection() {
  return (
    <section id="services" className="section" style={{ background: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      {/* BG decoration */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: '-100px', right: '-100px',
        width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(245,158,11,0.05) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <SectionHeading
          label="What We Do"
          title="Our Core Services"
          accentWord="Services"
          subtitle="From residential homes to massive infrastructure — we deliver comprehensive construction solutions with unmatched quality and expertise."
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: '1.5rem',
        }}>
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{ textAlign: 'center', marginTop: '3.5rem' }}
        >
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem', fontSize: '0.95rem' }}>
            Don&apos;t see what you&apos;re looking for? Contact us — we can help.
          </p>
          <a
            href="#contact"
            className="btn btn-outline-accent"
            onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
          >
            Discuss Your Project
          </a>
        </motion.div>
      </div>
    </section>
  );
}
