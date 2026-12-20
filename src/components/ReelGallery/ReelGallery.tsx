import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { REELS } from '../../data/reels';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useStudio } from '../../hooks/useStudio';
import { assetUrl } from '../../utils/assetUrl';
import styles from './ReelGallery.module.css';

type GalleryMode = 'stage' | 'filmstrip';

function getWrappedOffset(idx: number, activeIdx: number, total: number): number {
  let diff = idx - activeIdx;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export const ReelGallery: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const reducedMotion = useReducedMotion();
  const { openReel, setCursorState, registerVideo, playExclusiveVideo, activeReel } = useStudio();

  const [mode, setMode] = useState<GalleryMode>('stage');
  const [activeIdx, setActiveIdx] = useState(0);
  const [stageUnmuted, setStageUnmuted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  // Unified drag refs for Stage swipe & Filmstrip horizontal scroll
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const movedRef = useRef(false);
  const [dragDelta, setDragDelta] = useState(0);
  const [isDraggingStage, setIsDraggingStage] = useState(false);

  const currentReel = REELS[activeIdx];

  // Observe section visibility so only active card plays while in viewport & theater modal is closed
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        setIsVisible(visible);
        if (!visible) setStageUnmuted(false);
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Exclusively play the active reel video when section is visible and lightbox is closed
  useEffect(() => {
    const activeVid = videoRefs.current[activeIdx];
    if (!activeVid) return;

    if (isVisible && !activeReel) {
      registerVideo(activeVid);
      activeVid.muted = !stageUnmuted;
      playExclusiveVideo(activeVid);
    } else if (!activeVid.paused) {
      activeVid.pause();
    }
  }, [activeIdx, isVisible, activeReel, stageUnmuted, mode, registerVideo, playExclusiveVideo]);

  const stepReel = (dir: -1 | 1) => {
    setTilt({ rx: 0, ry: 0 });
    setActiveIdx((prev) => (prev + dir + REELS.length) % REELS.length);
  };

  const selectReel = (idx: number) => {
    setTilt({ rx: 0, ry: 0 });
    setActiveIdx(idx);
    if (mode === 'filmstrip' && trackRef.current) {
      const card = trackRef.current.children[idx] as HTMLElement | undefined;
      card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  // Stage pointer drag / swipe handlers
  const onStagePointerDown = (e: React.PointerEvent) => {
    // Allow buttons inside HUD to handle their own clicks cleanly
    if ((e.target as HTMLElement).closest('button[data-hud-ctrl="true"]')) return;
    isDraggingRef.current = true;
    movedRef.current = false;
    startXRef.current = e.clientX;
    setDragDelta(0);
    setIsDraggingStage(true);
  };

  const onStagePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - startXRef.current;
    if (Math.abs(dx) > 6) movedRef.current = true;
    setDragDelta(Math.max(-140, Math.min(140, dx * 0.45)));
  };

  const onStagePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const rawDx = e.clientX - startXRef.current;
    isDraggingRef.current = false;
    setIsDraggingStage(false);
    setDragDelta(0);

    if (rawDx < -38) {
      stepReel(1);
    } else if (rawDx > 38) {
      stepReel(-1);
    }
  };

  // Filmstrip horizontal drag handlers
  const onStripPointerDown = (e: React.PointerEvent) => {
    const track = trackRef.current;
    if (!track) return;
    isDraggingRef.current = true;
    movedRef.current = false;
    startXRef.current = e.pageX - track.offsetLeft;
    scrollLeftRef.current = track.scrollLeft;
  };

  const onStripPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.3;
    if (Math.abs(walk) > 6) movedRef.current = true;
    trackRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  const onStripPointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleStageKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepReel(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepReel(-1);
    }
  };

  const handleCenterTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isDraggingRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 6.5).toFixed(2)),
      ry: Number((nx * 6.5).toFixed(2)),
    });
  };

  return (
    <section
      ref={sectionRef}
      id="reels"
      className={styles.section}
      aria-label="Interactive Reels Gallery"
      onKeyDown={handleStageKeyDown}
    >
      <div className="container">
        <div className={styles.top}>
          <div>
            <span
              className="t-meta"
              style={{ color: 'var(--accent)', display: 'block', marginBottom: '0.6rem' }}
            >
              Work in Motion · 9:16 Reels
            </span>
            <h2 className="t-display-lg" style={{ margin: 0 }}>
              Edited for the <span className="t-serif-italic">first three seconds.</span>
            </h2>
          </div>

          <div className={styles.controls}>
            <div className={styles.modeSwitch} role="group" aria-label="Reels display mode">
              <button
                type="button"
                className={`${styles.modeBtn} ${mode === 'stage' ? styles.modeBtnActive : ''}`}
                aria-pressed={mode === 'stage'}
                onClick={() => {
                  setMode('stage');
                  setStageUnmuted(false);
                }}
              >
                Arc Stage
              </button>
              <button
                type="button"
                className={`${styles.modeBtn} ${mode === 'filmstrip' ? styles.modeBtnActive : ''}`}
                aria-pressed={mode === 'filmstrip'}
                onClick={() => {
                  setMode('filmstrip');
                  setStageUnmuted(false);
                }}
              >
                Filmstrip
              </button>
            </div>

            <div className={styles.navGroup}>
              <span className={styles.counter} aria-live="polite">
                {currentReel.number} / 0{REELS.length}
              </span>
              <button
                type="button"
                className={styles.navBtn}
                onClick={() => stepReel(-1)}
                aria-label="Previous reel"
              >
                <ArrowLeft size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={styles.navBtn}
                onClick={() => stepReel(1)}
                aria-label="Next reel"
              >
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {mode === 'stage' ? (
        <div
          className={styles.stageOuter}
          onPointerDown={onStagePointerDown}
          onPointerMove={onStagePointerMove}
          onPointerUp={onStagePointerUp}
          onPointerCancel={onStagePointerUp}
          onMouseEnter={() => setCursorState('drag')}
          onMouseLeave={() => setCursorState('default')}
        >
          {/* Kai Marlow inspired background typographic parallax layer */}
          <div className={styles.ghostBackdrop} aria-hidden="true">
            <span
              className={styles.ghostWords}
              style={{
                transform: reducedMotion
                  ? 'none'
                  : `translate3d(${(3.5 - activeIdx) * 2.4}%, 0, 0)`,
              }}
            >
              XIXI IN MOTION
            </span>
          </div>

          {/* Allia Berfe inspired 3D spatial perspective arc carousel */}
          <div className={styles.stage3d} role="region" aria-label="3D spatial reel carousel">
            {REELS.map((reel, idx) => {
              const offset = getWrappedOffset(idx, activeIdx, REELS.length);
              const abs = Math.abs(offset);
              const isActive = offset === 0;
              const isVisibleArc = abs <= 2;

              // Curved spatial arc coordinates with live drag delta feedback
              let txExpr = '0px';
              let tz = 0;
              let ry = 0;
              let scale = 1;
              let opacity = 1;
              let bright = 1;
              let zIdx = 20;

              if (offset === 0) {
                txExpr = `${dragDelta}px`;
              } else if (abs === 1) {
                const sign = offset > 0 ? 1 : -1;
                txExpr = `calc(${sign * 1.02} * var(--spread) + ${dragDelta * 0.65}px)`;
                tz = -135;
                ry = -sign * 16;
                scale = 0.84;
                opacity = 0.82;
                bright = 0.78;
                zIdx = 15;
              } else if (abs === 2) {
                const sign = offset > 0 ? 1 : -1;
                txExpr = `calc(${sign * 1.84} * var(--spread) + ${dragDelta * 0.4}px)`;
                tz = -280;
                ry = -sign * 27;
                scale = 0.68;
                opacity = 0.46;
                bright = 0.58;
                zIdx = 10;
              } else {
                const sign = offset >= 0 ? 1 : -1;
                txExpr = `calc(${sign * 2.45} * var(--spread))`;
                tz = -420;
                ry = -sign * 34;
                scale = 0.54;
                opacity = 0;
                bright = 0.4;
                zIdx = 1;
              }

              const activeSrc =
                isActive && stageUnmuted ? reel.videoSrc : isActive ? reel.previewSrc : undefined;

              return (
                <article
                  key={reel.id}
                  className={`${styles.arcCard} ${isActive ? styles.arcCardActive : ''} ${
                    !isVisibleArc ? styles.arcCardHidden : ''
                  } ${isDraggingStage ? styles.arcCardDragging : ''}`}
                  style={
                    {
                      '--arc-x': txExpr,
                      '--arc-z': `${tz}px`,
                      '--arc-ry': `${ry}deg`,
                      '--arc-scale': scale,
                      '--arc-opacity': opacity,
                      '--arc-bright': bright,
                      '--arc-zidx': zIdx,
                    } as React.CSSProperties
                  }
                  aria-hidden={!isVisibleArc}
                >
                  <div
                    className={styles.arcFrame}
                    onMouseMove={isActive ? handleCenterTilt : undefined}
                    onMouseLeave={
                      isActive ? () => setTilt({ rx: 0, ry: 0 }) : undefined
                    }
                    style={
                      isActive && !reducedMotion
                        ? {
                            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                          }
                        : undefined
                    }
                  >
                    <button
                      type="button"
                      className={styles.frameHit}
                      tabIndex={isVisibleArc ? 0 : -1}
                      onClick={() => {
                        if (movedRef.current) return;
                        if (isActive) {
                          setStageUnmuted(false);
                          openReel(reel.id);
                        } else {
                          selectReel(idx);
                        }
                      }}
                      onMouseEnter={(e) => {
                        e.stopPropagation();
                        setCursorState(isActive ? 'play' : 'view');
                      }}
                      onMouseLeave={() => setCursorState('drag')}
                      aria-label={
                        isActive
                          ? `Watch ${reel.title} (${reel.client}) in fullscreen theater`
                          : `Focus ${reel.title} (${reel.client})`
                      }
                    >
                      <img
                        className={styles.posterImg}
                        src={assetUrl(reel.posterSrc)}
                        alt={`${reel.title} — ${reel.client}`}
                        loading="eager"
                        decoding="async"
                      />
                      <video
                        ref={(el) => {
                          videoRefs.current[idx] = el;
                        }}
                        className={`${styles.previewVid} ${isActive ? styles.previewVidVisible : ''}`}
                        src={activeSrc ? assetUrl(activeSrc) : undefined}
                        muted={!isActive || !stageUnmuted}
                        loop
                        playsInline
                        preload="none"
                        aria-hidden="true"
                      />
                    </button>

                    {/* Architectural corner registration brackets */}
                    <span className={styles.regTopLeft} aria-hidden="true" />
                    <span className={styles.regBottomRight} aria-hidden="true" />

                    <div className={styles.cardTopHud}>
                      <span className={styles.hudChip}>{reel.number}</span>
                      <span className={styles.hudChip}>{reel.duration}</span>
                    </div>

                    {isActive && (
                      <div className={styles.hudActions}>
                        <button
                          type="button"
                          data-hud-ctrl="true"
                          className={styles.stageSoundBtn}
                          onClick={(e) => {
                            e.stopPropagation();
                            setStageUnmuted((v) => !v);
                          }}
                          aria-label={stageUnmuted ? 'Mute preview audio' : 'Unmute preview audio'}
                        >
                          {stageUnmuted ? (
                            <Volume2 size={14} aria-hidden="true" />
                          ) : (
                            <VolumeX size={14} aria-hidden="true" />
                          )}
                        </button>

                        <button
                          type="button"
                          data-hud-ctrl="true"
                          className={styles.stagePlayBtn}
                          onClick={(e) => {
                            e.stopPropagation();
                            setStageUnmuted(false);
                            openReel(reel.id);
                          }}
                        >
                          <Play size={12} fill="currentColor" aria-hidden="true" />
                          <span>Theater</span>
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Synchronized active reel metadata + quick-select index rail */}
          <div className="container">
            <div className={styles.telemetryWrap}>
              <div className={styles.telemetryRow}>
                <div className={styles.telemetryInfo}>
                  <div className={styles.telemetryMeta}>
                    <span style={{ color: 'var(--accent)' }}>{currentReel.number}</span>
                    <span>{currentReel.client}</span>
                    <span>·</span>
                    <span>{currentReel.category}</span>
                    <span>·</span>
                    <span>{currentReel.duration}</span>
                    {currentReel.reachHighlight && (
                      <>
                        <span>·</span>
                        <span className={styles.telemetryReach}>{currentReel.reachHighlight}</span>
                      </>
                    )}
                  </div>
                  <h3 className={styles.telemetryTitle}>{currentReel.title}</h3>
                </div>

                <div className={styles.telemetryActions}>
                  <button
                    type="button"
                    className={styles.openStageBtn}
                    onClick={() => {
                      setStageUnmuted(false);
                      openReel(currentReel.id);
                    }}
                  >
                    <Play size={13} fill="currentColor" aria-hidden="true" />
                    <span>Watch Fullscreen</span>
                  </button>

                  {currentReel.projectSlug && (
                    <Link to={`/work/${currentReel.projectSlug}`} className={styles.caseLink}>
                      <span>Project Case</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>

              <div className={styles.thumbRail} role="tablist" aria-label="Select reel from index">
                {REELS.map((reel, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={reel.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`${styles.thumbItem} ${active ? styles.thumbItemActive : ''}`}
                      onClick={() => selectReel(idx)}
                    >
                      <img
                        className={styles.thumbImg}
                        src={assetUrl(reel.posterSrc)}
                        alt=""
                        loading="eager"
                        decoding="async"
                      />
                      <span className={styles.thumbMeta}>
                        <span className={styles.thumbNum}>{reel.number}</span>
                        <span className={styles.thumbClient}>{reel.client}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          ref={trackRef}
          className={styles.track}
          onPointerDown={onStripPointerDown}
          onPointerMove={onStripPointerMove}
          onPointerUp={onStripPointerUp}
          onPointerLeave={onStripPointerUp}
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
                    loading="eager"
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
      )}
    </section>
  );
};
