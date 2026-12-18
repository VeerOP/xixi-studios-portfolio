import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { ProjectImage } from '../../data/projects';
import { ResponsiveImage } from '../ResponsiveImage';
import styles from './ImageViewer.module.css';

interface ImageViewerProps {
  images: ProjectImage[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (idx: number) => void;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, images.length, onClose, onChangeIndex]);

  if (activeIndex === null) return null;
  const item = images[activeIndex];
  if (!item) return null;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label="Fullscreen image viewer"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (dx < -45) onChangeIndex((activeIndex + 1) % images.length);
        if (dx > 45) onChangeIndex((activeIndex - 1 + images.length) % images.length);
        touchStartX.current = null;
      }}
    >
      <div className={styles.top}>
        <span className="t-meta" style={{ color: 'var(--ink-light-muted)' }}>
          {activeIndex + 1} / {images.length}
        </span>
        <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close image viewer">
          <span>Close</span>
          <X size={15} aria-hidden="true" />
        </button>
      </div>

      <div className={styles.stage}>
        <button
          type="button"
          className={styles.navBtn}
          onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
          aria-label="Previous photograph"
        >
          <ArrowLeft size={18} />
        </button>

        <div className={styles.imgWrap}>
          <ResponsiveImage id={item.id} alt={item.alt} fit="contain" priority sizes="85vw" />
        </div>

        <button
          type="button"
          className={styles.navBtn}
          onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
          aria-label="Next photograph"
        >
          <ArrowRight size={18} />
        </button>
      </div>

      <p className={styles.caption}>{item.caption}</p>
    </div>
  );
};
