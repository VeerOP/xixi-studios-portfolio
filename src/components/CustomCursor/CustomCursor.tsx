import React, { useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useStudio } from '../../hooks/useStudio';
import styles from './CustomCursor.module.css';

const LABELS: Record<string, string> = {
  view: 'VIEW',
  play: 'PLAY',
  drag: 'DRAG',
  close: 'CLOSE',
};

export const CustomCursor: React.FC = () => {
  const isFinePointer = useMediaQuery('(pointer: fine)');
  const reducedMotion = useReducedMotion();
  const { cursorState } = useStudio();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isFinePointer || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(target.tagName)) {
        // Hide custom dot over standard form inputs/buttons unless badge label is active
        if (!LABELS[cursorState]) {
          setVisible(false);
          return;
        }
      }
      setVisible(true);
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [isFinePointer, reducedMotion]);

  if (!isFinePointer || reducedMotion) return null;

  const label = LABELS[cursorState];

  return (
    <div
      ref={cursorRef}
      className={styles.cursor}
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      <div className={`${styles.dot} ${label ? styles.badge : ''}`}>
        {label || null}
      </div>
    </div>
  );
};
