import React from 'react';
import { motion } from 'framer-motion';
import { ExperienceConfig } from '../config/experience';

interface BirthdayMessageProps {
  config: ExperienceConfig['loveNote'];
}

export const BirthdayMessage: React.FC<BirthdayMessageProps> = ({ config }) => {
  return (
    <section
      id="love-note"
      aria-labelledby="love-note-heading"
      style={{
        position: 'relative',
        padding: 'clamp(5rem, 11vw, 8.5rem) 0',
        background: 'var(--warm-ivory)',
        borderTop: '1px solid var(--border-hairline)',
        borderBottom: '1px solid var(--border-hairline)',
      }}
    >
      <div className="container" style={{ maxWidth: '820px' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginBottom: '3.25rem' }}
        >
          <p className="eyebrow" style={{ marginBottom: '0.9rem' }}>
            {config.eyebrow}
          </p>
          <h2 id="love-note-heading" className="editorial-heading">
            {config.heading}
          </h2>
          <div className="hairline-divider" style={{ marginTop: '1.75rem' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 3 C14 7, 17 10, 21 12 C17 14, 14 17, 12 21 C10 17, 7 14, 3 12 C7 10, 10 7, 12 3 Z"
                stroke="#D8B58A"
                strokeWidth="1.2"
                fill="#F7DDE3"
                fillOpacity="0.6"
              />
            </svg>
          </div>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gap: '1.65rem',
            padding: 'clamp(1.75rem, 5vw, 3.5rem)',
            borderRadius: 'var(--radius-lg)',
            background: 'linear-gradient(180deg, #FFF5F5 0%, #FFFCF8 100%)',
            border: '1px solid var(--border-hairline)',
            boxShadow: 'var(--shadow-soft)',
          }}
        >
          {config.paragraphs.map((paragraph, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.75,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(1rem, 1.3vw, 1.15rem)',
                lineHeight: 1.9,
                color: 'var(--text-secondary)',
              }}
            >
              {index === 0 ? (
                <>
                  <span
                    style={{
                      float: 'left',
                      fontFamily: 'var(--font-display)',
                      fontSize: '4.1rem',
                      lineHeight: 0.82,
                      paddingRight: '0.7rem',
                      paddingTop: '0.2rem',
                      color: 'var(--deep-berry)',
                      fontWeight: 500,
                    }}
                  >
                    {paragraph.charAt(0)}
                  </span>
                  {paragraph.slice(1)}
                </>
              ) : (
                paragraph
              )}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
};
