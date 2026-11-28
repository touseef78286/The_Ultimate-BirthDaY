import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface NavSection {
  id: string;
  label: string;
}

interface NavigationProps {
  sections: NavSection[];
  activeSectionId: string;
  progress: number;
  recipientName: string;
  onSelectSection: (id: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  sections,
  activeSectionId,
  progress,
  recipientName,
  onSelectSection,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleJump = (id: string) => {
    setMenuOpen(false);
    onSelectSection(id);
  };

  return (
    <>
      {/* Top Progress Bar */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: 'rgba(233, 170, 185, 0.25)',
          zIndex: 85,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${Math.min(100, Math.max(0, progress * 100))}%`,
            background: 'linear-gradient(90deg, #E9AAB9, #A94F69, #D8B58A)',
            transition: 'width 180ms ease-out',
          }}
        />
      </div>

      {/* Minimal Header */}
      <header
        style={{
          position: 'fixed',
          top: '0.9rem',
          left: 0,
          right: 0,
          zIndex: 75,
          pointerEvents: 'none',
          paddingInline: 'clamp(1rem, 3.5vw, 2.5rem)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <a
          href="#birthday-hero"
          onClick={(e) => {
            e.preventDefault();
            handleJump('birthday-hero');
          }}
          style={{
            pointerEvents: 'auto',
            textDecoration: 'none',
            fontFamily: 'var(--font-display)',
            fontSize: '1.25rem',
            fontStyle: 'italic',
            letterSpacing: '0.04em',
            color: 'var(--dark-plum)',
            background: 'rgba(255, 252, 248, 0.72)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            padding: '0.4rem 0.95rem',
            borderRadius: '9999px',
            border: '1px solid rgba(199, 125, 145, 0.2)',
          }}
        >
          Her Day · {recipientName}
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close chapters menu' : 'Open chapters menu'}
          style={{
            pointerEvents: 'auto',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.5rem 0.9rem',
            minHeight: '40px',
            borderRadius: '9999px',
            border: '1px solid rgba(199, 125, 145, 0.25)',
            background: 'rgba(255, 252, 248, 0.8)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            color: 'var(--dark-plum)',
            cursor: 'pointer',
            fontFamily: 'var(--font-body)',
            fontSize: '0.72rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
          }}
        >
          {menuOpen ? <X size={15} /> : <Menu size={15} />}
          <span>Chapters</span>
        </button>
      </header>

      {/* Chapter Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Story chapters"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              top: '4.1rem',
              right: 'clamp(1rem, 3.5vw, 2.5rem)',
              zIndex: 82,
              width: 'min(270px, calc(100vw - 2rem))',
              padding: '1.1rem',
              borderRadius: '18px',
              background: 'rgba(255, 252, 248, 0.94)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(199, 125, 145, 0.28)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <ul style={{ listStyle: 'none', display: 'grid', gap: '0.35rem' }}>
              {sections.map((section, idx) => {
                const isActive = section.id === activeSectionId;
                return (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => handleJump(section.id)}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.55rem 0.8rem',
                        borderRadius: '10px',
                        border: 'none',
                        background: isActive ? 'rgba(247, 221, 227, 0.65)' : 'transparent',
                        color: isActive ? 'var(--deep-berry)' : 'var(--dark-plum)',
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.84rem',
                        fontWeight: isActive ? 500 : 400,
                        cursor: 'pointer',
                      }}
                    >
                      <span>{section.label}</span>
                      <span
                        style={{
                          fontSize: '0.7rem',
                          opacity: 0.55,
                          fontFamily: 'var(--font-display)',
                          fontStyle: 'italic',
                        }}
                      >
                        0{idx + 1}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};
