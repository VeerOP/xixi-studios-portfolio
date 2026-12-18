import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { useStudio } from '../../hooks/useStudio';
import { ResponsiveImage } from '../ResponsiveImage';
import styles from './ProjectIndex.module.css';

export const ProjectIndex: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const { setCursorState } = useStudio();
  const active = PROJECTS[activeIdx];

  return (
    <div className={styles.wrap}>
      <div className={styles.list}>
        {PROJECTS.map((p, idx) => (
          <Link
            key={p.slug}
            to={`/work/${p.slug}`}
            className={styles.row}
            onMouseEnter={() => {
              setActiveIdx(idx);
              setCursorState('view');
            }}
            onMouseLeave={() => setCursorState('default')}
            onFocus={() => setActiveIdx(idx)}
          >
            <span className={styles.num}>{p.number}</span>
            <div className={styles.titleBlock}>
              <span className={styles.title}>{p.title}</span>
              <span className={styles.sub}>
                {p.category} · {p.services.join(' / ')}
              </span>
            </div>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        ))}
      </div>

      <div className={styles.previewCol} aria-hidden="true">
        <div className={styles.previewBox}>
          <ResponsiveImage id={active.coverImage} alt={active.title} sizes="360px" />
        </div>
        <p className={`${styles.previewMeta} t-meta`}>
          {active.number} — {active.title}
        </p>
      </div>
    </div>
  );
};
