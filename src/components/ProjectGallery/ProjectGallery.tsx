import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, Project } from '../../data/projects';
import { useStudio } from '../../hooks/useStudio';
import { assetUrl } from '../../utils/assetUrl';
import { ResponsiveImage } from '../ResponsiveImage';
import { ProjectIndex } from '../ProjectIndex/ProjectIndex';
import styles from './ProjectGallery.module.css';

const MediaFrame: React.FC<{
  imageId: string;
  alt: string;
  aspect?: '916' | '45';
  previewVideo?: string;
  sizes?: string;
}> = ({ imageId, alt, aspect = '916', previewVideo, sizes }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { registerVideo, playExclusiveVideo } = useStudio();
  const [hovered, setHovered] = useState(false);

  const handleEnter = () => {
    setHovered(true);
    if (videoRef.current) {
      registerVideo(videoRef.current);
      playExclusiveVideo(videoRef.current);
    }
  };

  const handleLeave = () => {
    setHovered(false);
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
  };

  return (
    <div
      className={`${styles.frame} ${aspect === '45' ? styles.frame45 : styles.frame916}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <ResponsiveImage id={imageId} alt={alt} sizes={sizes} />
      {previewVideo && (
        <video
          ref={videoRef}
          className={`${styles.previewVideo} ${hovered ? styles.previewVisible : ''}`}
          src={hovered ? assetUrl(previewVideo) : undefined}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
      )}
    </div>
  );
};

const ProjectHeader: React.FC<{ project: Project }> = ({ project }) => (
  <>
    <div className={styles.metaHeader}>
      <div className={styles.projectTitleWrap}>
        <span className={styles.projectNum}>{project.number}</span>
        <h3 className={`${styles.projectTitle} t-display-md`}>{project.title}</h3>
      </div>
      <div className={styles.metaRight}>
        <span className="t-meta">{project.category}</span>
        <span className="t-meta">{project.services.join(' · ')}</span>
      </div>
    </div>
    <p className={`${styles.summary} t-body`}>{project.summary}</p>
    {project.metrics && (
      <div className={styles.metricsStrip} aria-label="Verified reach metrics">
        {project.metrics.map((m, idx) => (
          <div key={m.label} className={styles.metricItem}>
            <span className={`${styles.metricVal} ${idx === project.metrics!.length - 1 ? styles.metricHighlight : ''}`}>
              {m.value}
            </span>
            <span className={styles.metricLbl}>{m.label}</span>
          </div>
        ))}
      </div>
    )}
  </>
);

export const ProjectGallery: React.FC = () => {
  const [view, setView] = useState<'gallery' | 'index'>('gallery');
  const { setCursorState } = useStudio();

  const p1 = PROJECTS[0]; // Lookbook Motion Study
  const p2 = PROJECTS[1]; // FCK-3
  const p3 = PROJECTS[2]; // Jewels of Siroya
  const p4 = PROJECTS[3]; // Pravaya
  const p5 = PROJECTS[4]; // Bridal & Festive Editorial
  const p6 = PROJECTS[5]; // Surge Supply
  const p7 = PROJECTS[6]; // Paddle Play
  const p8 = PROJECTS[7]; // Rashi

  const linkProps = {
    className: styles.projectLink,
    onMouseEnter: () => setCursorState('view'),
    onMouseLeave: () => setCursorState('default'),
  };

  return (
    <section id="work" className={styles.section} aria-label="Selected Work">
      <div className="container">
        <div className={styles.header}>
          <div className={styles.titleGroup}>
            <span className="t-meta" style={{ color: 'var(--accent)' }}>
              Selected Work · 01—08
            </span>
            <h2 className="t-display-lg" style={{ margin: 0 }}>
              Built to hold <span className="t-serif-italic">attention.</span>
            </h2>
          </div>

          <div className={styles.viewSwitch} role="group" aria-label="Portfolio view mode">
            <button
              type="button"
              onClick={() => setView('gallery')}
              className={`${styles.switchBtn} ${view === 'gallery' ? styles.switchActive : ''}`}
              aria-pressed={view === 'gallery'}
            >
              Gallery
            </button>
            <button
              type="button"
              onClick={() => setView('index')}
              className={`${styles.switchBtn} ${view === 'index' ? styles.switchActive : ''}`}
              aria-pressed={view === 'index'}
            >
              Index
            </button>
          </div>
        </div>

        {view === 'index' ? (
          <ProjectIndex />
        ) : (
          <div className={styles.list}>
            {/* 01 — LOOKBOOK MOTION STUDY: 4-frame horizontal sequence */}
            <article className={styles.projectRow}>
              <Link to={`/work/${p1.slug}`} {...linkProps}>
                <ProjectHeader project={p1} />
                <div className={styles.layoutSequence}>
                  <MediaFrame imageId="lookbook-01" alt={p1.gallery[0].alt} previewVideo={p1.previewVideo} />
                  <MediaFrame imageId="lookbook-02" alt={p1.gallery[1].alt} />
                  <MediaFrame imageId="lookbook-03" alt={p1.gallery[2].alt} />
                  <MediaFrame imageId="lookbook-05" alt={p1.gallery[4].alt} />
                </div>
                <span className={styles.exploreCue}>
                  Open Case <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </article>

            {/* 02 — FCK-3: Asymmetric hero + paired denim Pantone frames */}
            <article className={styles.projectRow}>
              <Link to={`/work/${p2.slug}`} {...linkProps}>
                <ProjectHeader project={p2} />
                <div className={styles.layoutDuo}>
                  <MediaFrame imageId="fck3-02" alt={p2.gallery[1].alt} previewVideo={p2.previewVideo} />
                  <div className={styles.duoSubGrid}>
                    <MediaFrame imageId="fck3-03" alt={p2.gallery[2].alt} />
                    <MediaFrame imageId="fck3-05" alt={p2.gallery[4].alt} />
                  </div>
                </div>
                <span className={styles.exploreCue}>
                  Open Case <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </article>

            {/* 03 — JEWELS OF SIROYA: Editorial story + sunlit product frames */}
            <article className={styles.projectRow}>
              <Link to={`/work/${p3.slug}`} {...linkProps}>
                <ProjectHeader project={p3} />
                <div className={styles.layoutStoryProduct}>
                  <MediaFrame imageId="story-siroya" alt={p3.gallery[0].alt} />
                  <MediaFrame imageId="siroya-02" alt={p3.gallery[2].alt} previewVideo={p3.previewVideo} />
                  <MediaFrame imageId="siroya-03" alt={p3.gallery[3].alt} />
                </div>
                <span className={styles.exploreCue}>
                  Open Case <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </article>

            {/* 04 — PRAVAYA: Hero 4:5 cover + 2x2 carousel spread */}
            <article className={styles.projectRow}>
              <Link to={`/work/${p4.slug}`} {...linkProps}>
                <ProjectHeader project={p4} />
                <div className={styles.layoutCarousel}>
                  <MediaFrame imageId="pravaya-01" alt={p4.gallery[0].alt} aspect="45" />
                  <div className={styles.carouselMiniGrid}>
                    <MediaFrame imageId="pravaya-02" alt={p4.gallery[1].alt} aspect="45" />
                    <MediaFrame imageId="pravaya-03" alt={p4.gallery[2].alt} aspect="45" />
                    <MediaFrame imageId="pravaya-04" alt={p4.gallery[3].alt} aspect="45" />
                    <MediaFrame imageId="pravaya-05" alt={p4.gallery[4].alt} aspect="45" />
                  </div>
                </div>
                <span className={styles.exploreCue}>
                  Open Case <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </article>

            {/* 05 — BRIDAL & FESTIVE EDITORIAL: High-contrast dark editorial band */}
            <article className={`${styles.projectRow} ${styles.darkBand}`}>
              <Link to={`/work/${p5.slug}`} {...linkProps}>
                <ProjectHeader project={p5} />
                <div className={styles.layoutStoryProduct}>
                  <MediaFrame imageId="story-bridal" alt={p5.gallery[0].alt} />
                  <MediaFrame imageId="bridal-03" alt={p5.gallery[3].alt} previewVideo={p5.previewVideo} />
                  <MediaFrame imageId="bridal-04" alt={p5.gallery[4].alt} />
                </div>
                <span className={styles.exploreCue}>
                  Open Case <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </article>

            {/* 06 — SURGE SUPPLY: 3-frame illustrated Mumbai triptych */}
            <article className={styles.projectRow}>
              <Link to={`/work/${p6.slug}`} {...linkProps}>
                <ProjectHeader project={p6} />
                <div className={styles.layoutIllustrated}>
                  <MediaFrame imageId="surge-01" alt={p6.gallery[0].alt} previewVideo={p6.previewVideo} />
                  <MediaFrame imageId="surge-02" alt={p6.gallery[1].alt} />
                  <MediaFrame imageId="surge-03" alt={p6.gallery[2].alt} />
                </div>
                <span className={styles.exploreCue}>
                  Open Case <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </article>

            {/* 07 & 08 — PADDLE PLAY & RASHI: Community + Founder Diptych */}
            <div className={styles.diptych}>
              <article className={styles.projectRow}>
                <Link to={`/work/${p7.slug}`} {...linkProps}>
                  <ProjectHeader project={p7} />
                  <div className={styles.duoSubGrid}>
                    <MediaFrame imageId="paddle-01" alt={p7.gallery[0].alt} previewVideo={p7.previewVideo} />
                    <MediaFrame imageId="paddle-02" alt={p7.gallery[1].alt} />
                  </div>
                  <span className={styles.exploreCue}>
                    Open Case <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              </article>

              <article className={styles.projectRow}>
                <Link to={`/work/${p8.slug}`} {...linkProps}>
                  <ProjectHeader project={p8} />
                  <div className={styles.duoSubGrid}>
                    <MediaFrame imageId="rashi-views-23k" alt={p8.gallery[0].alt} />
                    <MediaFrame imageId="rashi-views-17k" alt={p8.gallery[1].alt} previewVideo={p8.previewVideo} />
                  </div>
                  <span className={styles.exploreCue}>
                    Open Case <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              </article>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
