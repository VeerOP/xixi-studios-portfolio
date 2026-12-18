import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import { REELS } from '../../data/reels';
import { useStudio } from '../../hooks/useStudio';
import { assetUrl } from '../../utils/assetUrl';
import styles from './ReelGallery.module.css';

export const ReelGallery: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const movedRef = useRef(false);
  const { openReel, setCursorState, registerVideo, playExclusiveVideo } = useStudio();

  // Only play the single active reel preview when section is visible
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting;
        const activeVid = videoRefs.current[activeIdx];
        if (visible && activeVid) {
          registerVideo(activeVid);
          playExclusiveVideo(activeVid);
        } else if (activeVid && !activeVid.paused) {
          activeVid.pause();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(track);
    return () => obs.disconnect();
  }, [activeIdx, registerVideo, playExclusiveVideo]);

  const scrollByCard = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.max(0, Math.min(REELS.length - 1, activeIdx + dir));
    setActiveIdx(next);
    const card = track.children[next] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    const track = trackRef.current;
    if (!track) return;
    isDraggingRef.current = true;
    movedRef.current = false;
    startXRef.current = e.pageX - track.offsetLeft;
    scrollLeftRef.current = track.scrollLeft;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.3;
    if (Math.abs(walk) > 6) movedRef.current = true;
    trackRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  const onPointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <section id="reels" className={styles.section} aria-label="Interactive Reels Gallery">
      <div className="container">
        <div className={styles.top}>
          <div>
            <span className="t-meta" style={{ color: 'var(--accent)', display: 'block', marginBottom: '0.6rem' }}>
              Work in Motion · 9:16 Reels
            </span>
            <h2 className="t-display-lg" style={{ margin: 0 }}>
              Edited for the <span className="t-serif-italic">first three seconds.</span>
            </h2>
          </div>

          <div className={styles.controls}>
            <button
              type="button"
              className={styles.navBtn}
              onClick={() => scrollByCard(-1)}
              aria-label="Previous reel"
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={styles.navBtn}
              onClick={() => scrollByCard(1)}
              aria-label="Next reel"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className={styles.track}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        onMouseEnter={() => setCursorState('drag')}
        onMouseLeave={() => setCursorState('default')}
      >
        {REELS.map((reel, idx) => {
          const isActive = idx === activeIdx;
          return (
            <article
              key={reel.id}
              className={`${styles.card} ${isActive ? styles.cardActive : ''}`}
              onMouseEnter={() => setActiveIdx(idx)}
            >
              <button
                type="button"
                className={styles.posterWrap}
                onClick={() => {
                  if (!movedRef.current) openReel(reel.id);
                }}
                onMouseEnter={(e) => {
                  e.stopPropagation();
                  setCursorState('play');
                }}
                onMouseLeave={() => setCursorState('drag')}
                aria-label={`Play ${reel.title} (${reel.client})`}
              >
                <img
                  className={styles.posterImg}
                  src={assetUrl(reel.posterSrc)}
                  alt={`${reel.title} — ${reel.client}`}
                  loading="lazy"
                  decoding="async"
                />
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  className={styles.previewVid}
                  src={isActive ? assetUrl(reel.previewSrc) : undefined}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden="true"
                />
                <span className={styles.playIndicator} aria-hidden="true">
                  <Play size={14} fill="currentColor" />
                </span>
              </button>

              <div className={styles.cardMeta}>
                <h3 className={styles.cardTitle}>{reel.title}</h3>
                <span className="t-meta" style={{ color: 'var(--ink-light-muted)' }}>
                  {reel.duration}
                </span>
              </div>
              <span className={styles.cardSub}>
                {reel.client} · {reel.category}
              </span>
            </article>
          );
        })}
      </div>
    </section>
  );
};
