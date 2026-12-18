import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { STUDIO_CONTACT } from '../../data/studio';
import { ResponsiveImage } from '../ResponsiveImage';
import styles from './Footer.module.css';

const LETTERS = [
  { char: 'X', img: 'lookbook-02' },
  { char: 'I', img: null },
  { char: 'X', img: 'fck3-02' },
  { char: 'I', img: null },
  { char: ' ', img: null },
  { char: 'S', img: null },
  { char: 'T', img: null },
  { char: 'U', img: null },
  { char: 'D', img: null },
  { char: 'I', img: null },
  { char: 'O', img: null },
  { char: 'S', img: null },
];

export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const goSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.topRow}>
          <nav className={styles.links} aria-label="Footer navigation">
            <button type="button" onClick={() => goSection('work')}>Work</button>
            <Link to="/archive">Archive</Link>
            <button type="button" onClick={() => goSection('studio')}>Studio</button>
            <button type="button" onClick={() => goSection('contact')}>Contact</button>
            <a href={`mailto:${STUDIO_CONTACT.email}`}>Email</a>
          </nav>

          <button
            type="button"
            className={styles.links}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <span>Back to top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.wordmarkStage} aria-label="XIXI Studios">
          {LETTERS.map((item, idx) =>
            item.char === ' ' ? (
              <span key={idx} style={{ width: '0.35em' }} aria-hidden="true" />
            ) : (
              <span key={idx} className={`${styles.glyph} ${item.img ? styles.glyphX : ''}`}>
                {item.img && (
                  <span className={styles.xThumb} aria-hidden="true">
                    <ResponsiveImage id={item.img} alt="" sizes="140px" />
                  </span>
                )}
                {item.char}
              </span>
            )
          )}
        </div>

        <div className={styles.bottom}>
          <span>© 2026 {STUDIO_CONTACT.brand} · {STUDIO_CONTACT.location}</span>
          <span>{STUDIO_CONTACT.email}</span>
        </div>
      </div>
    </footer>
  );
};
