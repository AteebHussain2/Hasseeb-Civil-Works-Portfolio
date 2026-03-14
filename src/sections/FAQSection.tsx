'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';
import faqsData from '@/data/faqs.json';
import type { FAQ } from '@/types';
import { FaPlus, FaMinus } from 'react-icons/fa';

const faqs = faqsData as FAQ[];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section" style={{ background: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <SectionHeading
          label="FAQ"
          title="Frequently Asked Questions"
          accentWord="Questions"
          subtitle="Got questions? We've got answers. Here are the most common questions we receive from our clients."
        />

        <div style={{ maxWidth: '768px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid',
                borderColor: openIndex === i ? 'var(--accent-border)' : 'var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                transition: 'border-color 0.3s ease',
              }}
            >
              {/* Question */}
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  padding: '1.25rem 1.5rem',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontFamily: 'var(--font-body)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                  <span style={{
                    width: '28px', height: '28px',
                    borderRadius: '8px',
                    background: openIndex === i ? 'var(--accent)' : 'var(--accent-muted)',
                    border: '1px solid var(--accent-border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    color: openIndex === i ? '#0a0f1e' : 'var(--accent)',
                    flexShrink: 0,
                    transition: 'all 0.2s',
                  }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span style={{
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    color: openIndex === i ? 'var(--text-primary)' : 'var(--text-secondary)',
                    lineHeight: 1.5,
                    transition: 'color 0.2s',
                  }}>
                    {faq.question}
                  </span>
                </div>
                <motion.div
                  animate={{ rotate: openIndex === i ? 0 : 0 }}
                  style={{
                    flexShrink: 0,
                    color: openIndex === i ? 'var(--accent)' : 'var(--text-muted)',
                    transition: 'color 0.2s',
                  }}
                >
                  {openIndex === i ? <FaMinus size={12} /> : <FaPlus size={12} />}
                </motion.div>
              </button>

              {/* Answer */}
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{
                      padding: '0 1.5rem 1.5rem',
                      paddingLeft: 'calc(1.5rem + 28px + 0.875rem)',
                    }}>
                      <div style={{
                        width: '100%',
                        height: '1px',
                        background: 'var(--border-subtle)',
                        marginBottom: '1rem',
                      }} />
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.8, margin: 0 }}>
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
