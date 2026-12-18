import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFound: React.FC = () => (
  <main
    style={{
      minHeight: '80svh',
      paddingTop: 'calc(var(--nav-h) + 4rem)',
      paddingBottom: '4rem',
      display: 'flex',
      alignItems: 'center',
    }}
  >
    <div className="container">
      <span className="t-meta" style={{ color: 'var(--accent)', display: 'block', marginBottom: '0.75rem' }}>
        404 · Page Not Found
      </span>
      <h1 className="t-display-lg" style={{ margin: '0 0 1.25rem' }}>
        This frame isn’t in the <span className="t-serif-italic">cut.</span>
      </h1>
      <Link
        to="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          border: '1px solid var(--ink)',
          padding: '0.8rem 1.3rem',
          fontFamily: 'var(--font-display)',
          fontSize: '0.74rem',
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
        }}
      >
        <ArrowLeft size={14} />
        <span>Return to XIXI Studios</span>
      </Link>
    </div>
  </main>
);
