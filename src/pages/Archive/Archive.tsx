import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ARCHIVE_PIECES } from '../../data/studio';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useStudio } from '../../hooks/useStudio';
import { ResponsiveImage } from '../../components/ResponsiveImage';
import { ImageViewer } from '../../components/ImageViewer/ImageViewer';
import styles from './Archive.module.css';

export const Archive: React.FC = () => {
  const isDesktop = useMediaQuery('(min-width: 900px)');
  const [mode, setMode] = useState<'canvas' | 'grid'>(() => (isDesktop ? 'canvas' : 'grid'));
  const [viewerIdx, setViewerIdx] = useState<number | null>(null);
  const [offset, setOffset] = useState({ x: -80, y: -30 });
  const draggingRef = useRef(false);
  const startRef = useRef({ x: 0, y: 0 });
  const movedRef = useRef(false);
  const { setCursorState } = useStudio();

  useEffect(() => {
    document.title = 'Creative Archive — XIXI Studios';
    window.scrollTo(0, 0);
  }, []);

  const viewerImages = ARCHIVE_PIECES.map((a) => ({
    id: a.imageId,
    caption: `${a.title} · ${a.category}`,
    alt: a.title,
  }));

  const onPointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    movedRef.current = false;
    startRef.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    const nx = Math.max(-720, Math.min(80, e.clientX - startRef.current.x));
    const ny = Math.max(-680, Math.min(60, e.clientY - startRef.current.y));
    if (Math.hypot(nx - offset.x, ny - offset.y) > 4) movedRef.current = true;
    setOffset({ x: nx, y: ny });
  };

  const onPointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <main className={styles.page}>
      <div className="container">
        <Link to="/" className="t-meta" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', marginBottom: '1.25rem' }}>
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to Studio</span>
        </Link>

        <div className={styles.topBar}>
          <div>
            <span className="t-meta" style={{ color: 'var(--accent)', display: 'block', marginBottom: '0.4rem' }}>
              Visual Contact Sheet
            </span>
            <h1 className="t-display-lg" style={{ margin: 0 }}>
              Creative <span className="t-serif-italic">Archive.</span>
            </h1>
          </div>

          <div className={styles.modeSwitch} role="group" aria-label="Archive display mode">
            <button
              type="button"
              className={`${styles.modeBtn} ${mode === 'canvas' ? styles.modeActive : ''}`}
              onClick={() => setMode('canvas')}
            >
              2D Canvas
            </button>
            <button
              type="button"
              className={`${styles.modeBtn} ${mode === 'grid' ? styles.modeActive : ''}`}
              onClick={() => setMode('grid')}
            >
              Grid
            </button>
          </div>
        </div>

        {mode === 'canvas' ? (
          <div
            className={styles.canvasViewport}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
            onMouseEnter={() => setCursorState('drag')}
            onMouseLeave={() => setCursorState('default')}
          >
            <div className={styles.canvasHint}>Drag canvas to explore · Click any print to inspect</div>
            <div
              className={styles.canvasStage}
              style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
            >
              {ARCHIVE_PIECES.map((piece, idx) => (
                <button
                  key={piece.id}
                  type="button"
                  className={styles.pinCard}
                  style={{
                    left: `${piece.x}px`,
                    top: `${piece.y}px`,
                    width: `${piece.w}px`,
                    transform: `rotate(${piece.rotate}deg)`,
                  }}
                  onClick={() => {
                    if (!movedRef.current) setViewerIdx(idx);
                  }}
                  onMouseEnter={(e) => {
                    e.stopPropagation();
                    setCursorState('view');
                  }}
                  onMouseLeave={() => setCursorState('drag')}
                >
                  <div className={styles.pinImgWrap}>
                    <ResponsiveImage id={piece.imageId} alt={piece.title} sizes="260px" />
                  </div>
                  <span className={styles.pinLabel}>{piece.title}</span>
                  <span className="t-meta" style={{ color: 'var(--ink-muted)' }}>{piece.category}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className={styles.gridFallback}>
            {ARCHIVE_PIECES.map((piece, idx) => (
              <button
                key={piece.id}
                type="button"
                className={styles.gridCard}
                onClick={() => setViewerIdx(idx)}
              >
                <div className={styles.gridThumb}>
                  <ResponsiveImage id={piece.imageId} alt={piece.title} sizes="(min-width: 768px) 25vw, 46vw" />
                </div>
                <span className="t-body" style={{ fontWeight: 600 }}>{piece.title}</span>
                <span className="t-meta" style={{ color: 'var(--ink-muted)' }}>{piece.category}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <ImageViewer
        images={viewerImages}
        activeIndex={viewerIdx}
        onClose={() => setViewerIdx(null)}
        onChangeIndex={setViewerIdx}
      />
    </main>
  );
};
