'use client';

import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  onClose: () => void;
}

export default function Lightbox({ children, onClose }: Props) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.92)',
        zIndex: 'var(--z-lightbox)' as unknown as number,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        animation: 'fadeIn 0.25s ease',
        padding: '40px',
      } as React.CSSProperties}
      onClick={onClose}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        aria-label="Close lightbox"
        style={{
          position: 'absolute',
          top: '24px',
          right: '24px',
          background: 'none',
          border: 'none',
          color: 'var(--cream)',
          cursor: 'pointer',
          padding: '8px',
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      {/* Content */}
      <div
        onClick={e => e.stopPropagation()}
        style={{
          maxWidth: '80vw',
          maxHeight: '80vh',
          width: '100%',
          borderRadius: '2px',
          overflow: 'hidden',
        }}
      >
        {children}
      </div>
    </div>
  );
}
