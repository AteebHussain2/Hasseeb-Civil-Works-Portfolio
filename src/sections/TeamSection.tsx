'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import SectionHeading from '@/components/SectionHeading';
import teamData from '@/data/team.json';
import type { TeamMember } from '@/types';
import { FaLinkedin, FaEnvelope } from 'react-icons/fa';

const team = teamData as TeamMember[];

export default function TeamSection() {
  return (
    <section id="team" className="section" style={{ background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <SectionHeading
          label="Meet the Team"
          title="The Experts Behind Every Project"
          accentWord="Experts"
          subtitle="Our team of seasoned engineers, architects, and construction professionals brings decades of combined expertise to every project."
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))',
          gap: '1.5rem',
        }}>
          {team.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                transition: 'all 0.3s ease',
                cursor: 'default',
              }}
              whileHover={{
                y: -6,
                borderColor: 'var(--accent-border)',
                boxShadow: '0 12px 40px rgba(245,158,11,0.1)',
              }}
            >
              {/* Avatar */}
              <div style={{ position: 'relative', aspectRatio: '1', overflow: 'hidden', background: 'var(--bg-card-hover)' }}>
                <Image
                  src={member.avatar}
                  alt={member.name}
                  fill
                  style={{ objectFit: 'cover', transition: 'transform 0.4s ease' }}
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    img.style.display = 'none';
                    const parent = img.parentElement;
                    if (parent) {
                      parent.style.display = 'flex';
                      parent.style.alignItems = 'center';
                      parent.style.justifyContent = 'center';
                      parent.innerHTML = `<div style="width:80px;height:80px;border-radius:50%;background:var(--accent-muted);border:2px solid var(--accent-border);display:flex;align-items:center;justify-content:center;font-size:2rem;font-weight:700;color:var(--accent);font-family:var(--font-heading)">${member.name.charAt(0)}</div>`;
                    }
                  }}
                />
                {/* Overlay with social links */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(10,15,30,0.8)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                }}
                  className="team-overlay"
                >
                  {member.social.linkedin && (
                    <a
                      href={member.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        width: '40px', height: '40px',
                        borderRadius: '10px',
                        background: 'var(--accent)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: '#0a0f1e',
                        transition: 'transform 0.2s',
                      }}
                      onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.transform = 'scale(1.1)'}
                      onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.transform = 'scale(1)'}
                    >
                      <FaLinkedin size={16} />
                    </a>
                  )}
                  {member.social.email && (
                    <a
                      href={`mailto:${member.social.email}`}
                      style={{
                        width: '40px', height: '40px',
                        borderRadius: '10px',
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-muted)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'var(--text-secondary)',
                        transition: 'transform 0.2s',
                      }}
                      onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.transform = 'scale(1.1)'}
                      onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.transform = 'scale(1)'}
                    >
                      <FaEnvelope size={14} />
                    </a>
                  )}
                </div>
              </div>

              {/* Info */}
              <div style={{ padding: '1.25rem' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                  {member.name}
                </h3>
                <div style={{ fontSize: '0.78rem', color: 'var(--accent)', fontWeight: 600, marginBottom: '0.6rem' }}>
                  {member.role}
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '0.75rem' }}>
                  {member.bio.slice(0, 90)}...
                </p>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                  {member.qualifications}
                </div>
              </div>

              <style>{`
                div:hover .team-overlay { opacity: 1 !important; }
              `}</style>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
