import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../../data/services';
import { ResponsiveImage } from '../ResponsiveImage';
import styles from './Capabilities.module.css';

export const Capabilities: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SERVICES[activeIdx];

  return (
    <section id="capabilities" className={styles.section} aria-label="Capabilities">
      <div className="container">
        <div className={styles.top}>
          <div>
            <span className="t-meta" style={{ color: 'var(--accent)', display: 'block', marginBottom: '0.5rem' }}>
              Capabilities
            </span>
            <h2 className="t-display-lg" style={{ margin: 0 }}>
              What we <span className="t-serif-italic">make.</span>
            </h2>
          </div>

          <Link to="/archive" className={styles.archiveBtn}>
            <span>Explore Creative Archive</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.grid}>
          <div className={styles.list}>
            {SERVICES.map((srv, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div key={srv.number} className={`${styles.item} ${isActive ? styles.itemActive : ''}`}>
                  <button
                    type="button"
                    className={styles.itemBtn}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    aria-expanded={isActive}
                  >
                    <span className={styles.num}>{srv.number}</span>
                    <span>
                      <span className={styles.title}>{srv.title}</span>
                      <span className={styles.line}>{srv.line}</span>
                    </span>
                    <span className={styles.tag}>{srv.tag}</span>
                  </button>

                  {isActive && (
                    <div className={styles.mobilePreview}>
                      <ResponsiveImage id={srv.previewImage} alt={srv.previewAlt} sizes="280px" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className={styles.desktopPreview} aria-live="polite">
            <div className={styles.previewFrame}>
              <ResponsiveImage id={current.previewImage} alt={current.previewAlt} sizes="390px" />
            </div>
            <p className={`${styles.previewCap} t-meta`}>
              {current.number} — {current.tag}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
