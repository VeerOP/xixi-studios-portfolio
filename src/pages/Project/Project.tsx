import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Play } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { useStudio } from '../../hooks/useStudio';
import { assetUrl } from '../../utils/assetUrl';
import { ResponsiveImage } from '../../components/ResponsiveImage';
import { ImageViewer } from '../../components/ImageViewer/ImageViewer';
import { NotFound } from '../NotFound/NotFound';
import styles from './Project.module.css';

export const ProjectPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { openReel, setCursorState, setInquiryPreselectedService, setInquiryProjectNote } = useStudio();
  const [viewerIdx, setViewerIdx] = useState<number | null>(null);
  const [playInline, setPlayInline] = useState(false);

  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const project = idx >= 0 ? PROJECTS[idx] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    setPlayInline(false);
    if (project) {
      document.title = `${project.title} — XIXI Studios`;
    }
  }, [project]);

  if (!project) return <NotFound />;

  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  const handleEnquire = () => {
    setInquiryPreselectedService(project.fullVideo ? 'Reels & Short Films' : 'Social Content & Carousels');
    setInquiryProjectNote(`Interested in a project inspired by ${project.title} (${project.category}).`);
    navigate('/#contact');
  };

  return (
    <main className={styles.page}>
      <div className="container">
        <Link to="/#work" className={styles.backLink}>
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Back to Work</span>
        </Link>

        <div className={styles.heroGrid}>
          <div>
            <span className="t-meta" style={{ color: 'var(--accent)' }}>
              Project {project.number} {project.selfInitiated ? '· Self-Initiated' : ''}
            </span>
            <h1 className={`${styles.title} t-display-lg`}>{project.title}</h1>
            <p className="t-body-lg" style={{ color: 'var(--ink-muted)', maxWidth: '40ch', margin: 0 }}>
              {project.summary}
            </p>

            <div className={styles.metaTable}>
              {project.client && (
                <div className={styles.metaRow}>
                  <span className={styles.metaKey}>Client</span>
                  <span>{project.client}</span>
                </div>
              )}
              <div className={styles.metaRow}>
                <span className={styles.metaKey}>Category</span>
                <span>{project.category}</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaKey}>Scope</span>
                <span>{project.services.join(' · ')}</span>
              </div>
              {project.year && (
                <div className={styles.metaRow}>
                  <span className={styles.metaKey}>Year</span>
                  <span>{project.year}</span>
                </div>
              )}
            </div>

            {project.metrics && (
              <div className={styles.metricsRow} aria-label="Verified reach metrics">
                {project.metrics.map((m, mIdx) => (
                  <div key={m.label}>
                    <span
                      className={styles.metricValue}
                      style={mIdx === project.metrics!.length - 1 ? { color: 'var(--accent)' } : undefined}
                    >
                      {m.value}
                    </span>
                    <span className={styles.metricLabel}>{m.label}</span>
                  </div>
                ))}
              </div>
            )}

            {project.palette && (
              <div className={styles.paletteRow} aria-label="Project colour system">
                {project.palette.map((sw) => (
                  <div key={sw.name} className={styles.swatch}>
                    <span className={styles.swatchBox} style={{ backgroundColor: sw.hex }} />
                    <span>{sw.name}</span>
                  </div>
                ))}
              </div>
            )}

            {project.btsNote && (
              <p className="t-body" style={{ marginTop: '1.25rem', color: 'var(--ink-muted)' }}>
                {project.btsNote}
              </p>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <button type="button" onClick={handleEnquire} className={styles.enquireBtn}>
                <span>Start a similar project</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>

              {project.fullVideo && (
                <button
                  type="button"
                  onClick={() => openReel(project.slug)}
                  className={styles.enquireBtn}
                  style={{ background: 'transparent', color: 'var(--ink)', border: '1px solid var(--ink)' }}
                >
                  <Play size={14} fill="currentColor" aria-hidden="true" />
                  <span>Open Fullscreen Reel</span>
                </button>
              )}
            </div>
          </div>

          <div className={`${styles.heroMedia} ${project.layout === 'carousel-spread' ? styles.heroMedia45 : ''}`}>
            {project.fullVideo && playInline ? (
              <video
                className={styles.videoEl}
                src={assetUrl(project.fullVideo)}
                poster={project.videoPoster ? assetUrl(project.videoPoster) : undefined}
                controls
                autoPlay
                playsInline
              />
            ) : (
              <>
                <ResponsiveImage id={project.coverImage} alt={project.title} priority sizes="410px" />
                {project.fullVideo && (
                  <button
                    type="button"
                    onClick={() => setPlayInline(true)}
                    aria-label={`Play ${project.title} reel inline`}
                    style={{
                      position: 'absolute',
                      bottom: '1rem',
                      right: '1rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      backgroundColor: 'rgba(22, 22, 22, 0.9)',
                      color: 'var(--ink-light)',
                      padding: '0.6rem 0.95rem',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      border: '1px solid rgba(245, 243, 237, 0.25)',
                    }}
                  >
                    <Play size={13} fill="currentColor" aria-hidden="true" />
                    <span>Play Reel</span>
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        <section className={styles.gallerySection} aria-label="Project frames and stills">
          <span className="t-meta" style={{ color: 'var(--ink-muted)' }}>
            Selected Frames & Spreads — Click to inspect fullscreen
          </span>
          <div className={styles.galleryGrid}>
            {project.gallery.map((item, gIdx) => (
              <button
                key={item.id}
                type="button"
                className={styles.galleryBtn}
                onClick={() => setViewerIdx(gIdx)}
                onMouseEnter={() => setCursorState('view')}
                onMouseLeave={() => setCursorState('default')}
              >
                <div className={styles.galleryFrame}>
                  <ResponsiveImage id={item.id} alt={item.alt} sizes="(min-width: 900px) 30vw, 92vw" />
                </div>
                <span className={styles.galleryCap}>{item.caption}</span>
              </button>
            ))}
          </div>
        </section>

        <div className={styles.nextProject}>
          <div>
            <span className="t-meta" style={{ color: 'var(--ink-muted)', display: 'block', marginBottom: '0.4rem' }}>
              Next Project
            </span>
            <Link to={`/work/${nextProject.slug}`} className={`${styles.nextLink} t-display-md`}>
              {nextProject.number} · {nextProject.title}
            </Link>
          </div>
          <Link to={`/work/${nextProject.slug}`} className={styles.backLink} style={{ marginBottom: 0 }}>
            <span>Open</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      <ImageViewer
        images={project.gallery}
        activeIndex={viewerIdx}
        onClose={() => setViewerIdx(null)}
        onChangeIndex={setViewerIdx}
      />
    </main>
  );
};
