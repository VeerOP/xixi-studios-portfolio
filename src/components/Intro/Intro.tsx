import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ResponsiveImage } from '../ResponsiveImage';
import styles from './Intro.module.css';

const GLYPHS = [
  { char: 'X', img: 'lookbook-02', isI: false },
  { char: 'I', img: 'fck3-02', isI: true },
  { char: 'X', img: 'story-siroya', isI: false },
  { char: 'I', img: 'surge-01', isI: true },
];

export const Intro: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(() => {
    if (typeof window === 'undefined') return true;
    return sessionStorage.getItem('xixi_intro_seen') === '1';
  });

  useEffect(() => {
    if (done || reducedMotion) {
      if (typeof window !== 'undefined') sessionStorage.setItem('xixi_intro_seen', '1');
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem('xixi_intro_seen', '1');
          setDone(true);
          onComplete();
        },
      });

      tl.fromTo(
        '.intro-glyph',
        { yPercent: 105, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.48, stagger: 0.06, ease: 'power3.out' }
      )
        .to(
          '.intro-photo',
          { opacity: 0.88, scale: 1, duration: 0.34, stagger: 0.05, ease: 'power2.out' },
          '-=0.22'
        )
        .to('.intro-photo', { opacity: 0, duration: 0.2, stagger: 0.03 }, '+=0.15')
        .to(rootRef.current, {
          yPercent: -100,
          duration: 0.52,
          ease: 'power4.inOut',
        });
    }, rootRef);

    return () => ctx.revert();
  }, [done, reducedMotion, onComplete]);

  if (done || reducedMotion) return null;

  return (
    <div ref={rootRef} className={styles.intro} aria-hidden="true">
      <div className={styles.letters}>
        {GLYPHS.map((g, idx) => (
          <div key={idx} className={`${styles.glyphBox} ${g.isI ? styles.glyphI : ''}`}>
            <div className={`${styles.glyphPhoto} intro-photo`}>
              <ResponsiveImage id={g.img} alt="" priority sizes="160px" />
            </div>
            <span className={`${styles.glyphChar} intro-glyph`}>{g.char}</span>
          </div>
        ))}
      </div>
      <div className={styles.meta}>
        <span>XIXI STUDIOS</span>
        <span>MUMBAI, INDIA</span>
      </div>
    </div>
  );
};
