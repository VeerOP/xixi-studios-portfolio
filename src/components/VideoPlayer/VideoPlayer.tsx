import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { useStudio } from '../../hooks/useStudio';
import { assetUrl } from '../../utils/assetUrl';
import styles from './VideoPlayer.module.css';

export const VideoPlayer: React.FC = () => {
  const { activeReel, closeReel, nextReel, prevReel } = useStudio();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!activeReel) return;
    setProgress(0);
    setPlaying(true);
    const v = videoRef.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => setPlaying(false));
    }
  }, [activeReel]);

  useEffect(() => {
    if (!activeReel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeReel();
      if (e.key === 'ArrowRight') nextReel();
      if (e.key === 'ArrowLeft') prevReel();
      if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!activeReel) return null;

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const handleFullscreen = () => {
    const v = videoRef.current;
    if (v && v.requestFullscreen) v.requestFullscreen().catch(() => {});
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    v.currentTime = ratio * v.duration;
    setProgress(ratio * 100);
  };

  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true" aria-label={`Playing ${activeReel.title}`}>
      <div className={styles.topBar}>
        <div className={styles.info}>
          <span className="t-meta" style={{ color: 'var(--accent)' }}>
            {activeReel.number} · {activeReel.client}
          </span>
          <h2 className={styles.title}>{activeReel.title}</h2>
        </div>

        <button type="button" className={styles.closeBtn} onClick={closeReel} aria-label="Close video player">
          <span>Close</span>
          <X size={15} aria-hidden="true" />
        </button>
      </div>

      <div className={styles.stage}>
        <button type="button" className={styles.arrowBtn} onClick={prevReel} aria-label="Previous reel">
          <ArrowLeft size={18} aria-hidden="true" />
        </button>

        <div className={styles.videoShell}>
          <video
            ref={videoRef}
            className={styles.video}
            src={assetUrl(activeReel.videoSrc)}
            poster={assetUrl(activeReel.posterSrc)}
            playsInline
            muted={muted}
            loop
            autoPlay
            onClick={togglePlay}
            onTimeUpdate={() => {
              const v = videoRef.current;
              if (v && v.duration) setProgress((v.currentTime / v.duration) * 100);
            }}
          />
        </div>

        <button type="button" className={styles.arrowBtn} onClick={nextReel} aria-label="Next reel">
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>

      <div className={styles.bottomBar}>
        <div className={styles.progressWrap} onClick={handleScrub} role="slider" aria-label="Video progress" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
          <div className={styles.progressTrack}>
            <div className={styles.progressFill} style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className={styles.controlsRow}>
          <div className={styles.ctrlGroup}>
            <button type="button" className={styles.ctrlBtn} onClick={togglePlay}>
              {playing ? <Pause size={14} /> : <Play size={14} />}
              <span>{playing ? 'Pause' : 'Play'}</span>
            </button>
            <button type="button" className={styles.ctrlBtn} onClick={toggleMute}>
              {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              <span>{muted ? 'Unmute' : 'Mute'}</span>
            </button>
            <button type="button" className={styles.ctrlBtn} onClick={handleFullscreen} aria-label="Fullscreen">
              <Maximize2 size={14} />
            </button>
          </div>

          {activeReel.projectSlug && (
            <Link to={`/work/${activeReel.projectSlug}`} className={styles.projectLink} onClick={closeReel}>
              <span>View Project</span>
              <ArrowUpRight size={14} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
