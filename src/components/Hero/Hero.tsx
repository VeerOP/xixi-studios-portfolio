import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Play } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useStudio } from '../../hooks/useStudio';
import { ResponsiveImage } from '../ResponsiveImage';
import { ImageTrail } from '../ImageTrail/ImageTrail';
import styles from './Hero.module.css';

gsap.registerPlugin(ScrollTrigger);

const MOBILE_DECK = [
  { id: 'lookbook-02', label: 'Lookbook Motion Study' },
  { id: 'fck3-02', label: 'FCK-3 — Denim Campaign' },
  { id: 'story-siroya', label: 'Jewels of Siroya' },
  { id: 'pravaya-01', label: 'Pravaya — Social Design' },
  { id: 'surge-01', label: 'Surge Supply — Mumbai' },
];

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { openReel, setCursorState } = useStudio();
  const [deckIdx, setDeckIdx] = useState(0);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to('.hero-wordmark-scroll', {
        x: -36,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.hero-scatter-main', {
        y: -48,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.hero-scatter-left', {
        y: -26,
        rotation: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.hero-scatter-bottom', {
        y: -62,
        rotation: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollToWork = () => {
    const target = document.getElementById('work');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  const currentMobile = MOBILE_DECK[deckIdx];
  const peek1Mobile = MOBILE_DECK[(deckIdx + 1) % MOBILE_DECK.length];
  const peek2Mobile = MOBILE_DECK[(deckIdx + 2) % MOBILE_DECK.length];

  return (
    <section ref={heroRef} className={styles.hero} aria-label="XIXI Studios Hero">
      <ImageTrail containerRef={heroRef} />

      <div className="container">
        <div className={styles.topMeta}>
          <span className="t-meta">Independent Creative Studio</span>
          <span className="t-meta" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="x-mark" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            Mumbai, India
          </span>
        </div>

        <div className={styles.grid}>
          <div className={`${styles.wordmarkWrap} hero-wordmark-scroll`}>
            <h1 className={`${styles.wordmark} t-display-hero`}>
              XIXI
              <br />
              STUDIOS
              <span className={styles.wordmarkSub}>Good taste, in motion.</span>
            </h1>
          </div>

          {/* Desktop Art-Directed Archive Composition */}
          <div className={styles.scatterDesktop}>
            <div className={`${styles.scatterItem} ${styles.scatterLeft} hero-scatter-left`}>
              <ResponsiveImage
                id="pravaya-01"
                alt="Pravaya burgundy jewellery carousel design"
                priority
                sizes="(min-width: 900px) 20vw, 40vw"
              />
            </div>
            <div className={`${styles.scatterItem} ${styles.scatterMain} hero-scatter-main`}>
              <ResponsiveImage
                id="lookbook-02"
                alt="Overhead editorial fashion lookbook frame"
                priority
                sizes="(min-width: 900px) 28vw, 50vw"
              />
            </div>
          </div>

          {/* Mobile Touch-Interactive Fanned Print Stack */}
          <div className={styles.mobileStack}>
            <div className={styles.stackFan}>
              <div className={`${styles.stackCard} ${styles.stackCardPeek2}`} aria-hidden="true">
                <ResponsiveImage id={peek2Mobile.id} alt="" sizes="80vw" />
              </div>
              <div className={`${styles.stackCard} ${styles.stackCardPeek1}`} aria-hidden="true">
                <ResponsiveImage id={peek1Mobile.id} alt="" sizes="80vw" />
              </div>
              <button
                type="button"
                className={`${styles.stackCard} ${styles.stackCardFront}`}
                onClick={() => setDeckIdx((i) => (i + 1) % MOBILE_DECK.length)}
                aria-label={`Cycle studio work preview (${deckIdx + 1} of ${MOBILE_DECK.length})`}
              >
                <ResponsiveImage
                  id={currentMobile.id}
                  alt={currentMobile.label}
                  priority
                  sizes="90vw"
                />
              </button>
            </div>
            <div className={styles.stackCaption}>
              <span>{currentMobile.label}</span>
              <span>Tap · {deckIdx + 1}/{MOBILE_DECK.length}</span>
            </div>
          </div>
        </div>

        <div className={styles.bottomRow}>
          <p className={`${styles.introCopy} t-body-lg`}>
            Independent creative studio producing social content, reels, photography and visual
            direction for brands people want to watch.
          </p>

          <div className={styles.ctaGroup}>
            <span className={styles.trailHint} aria-hidden="true">
              <span className="x-mark" style={{ color: 'var(--accent)' }} />
              Move cursor to explore archive
            </span>

            <button
              type="button"
              onClick={scrollToWork}
              className={styles.primaryBtn}
              onMouseEnter={() => setCursorState('view')}
              onMouseLeave={() => setCursorState('default')}
            >
              <span>Explore Work</span>
              <ArrowDownRight size={15} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => openReel('lookbook')}
              className={styles.secondaryBtn}
              onMouseEnter={() => setCursorState('play')}
              onMouseLeave={() => setCursorState('default')}
            >
              <Play size={14} fill="currentColor" aria-hidden="true" />
              <span>Watch Reel</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
