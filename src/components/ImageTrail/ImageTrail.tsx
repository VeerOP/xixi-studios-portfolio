import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MEDIA_IMAGES } from '../../data/mediaManifest';
import { assetUrl } from '../../utils/assetUrl';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import styles from './ImageTrail.module.css';

const TRAIL_IDS = [
  'lookbook-01',
  'fck3-03',
  'story-siroya',
  'pravaya-02',
  'bridal-03',
  'surge-02',
  'rashi-04',
  'paddle-01',
];

const MAX_ACTIVE = 4;
const MIN_DISTANCE = 130;

export const ImageTrail: React.FC<{ containerRef: React.RefObject<HTMLElement | null> }> = ({
  containerRef,
}) => {
  const layerRef = useRef<HTMLDivElement>(null);
  const isFine = useMediaQuery('(pointer: fine)');
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const layer = layerRef.current;
    if (!container || !layer || !isFine || reducedMotion) return;

    let lastX = -999;
    let lastY = -999;
    let index = 0;
    let zCounter = 10;

    const spawn = (x: number, y: number) => {
      const id = TRAIL_IDS[index % TRAIL_IDS.length];
      index += 1;
      const asset = MEDIA_IMAGES[id];
      if (!asset) return;

      // Cap simultaneous trail cards
      while (layer.children.length >= MAX_ACTIVE) {
        const oldest = layer.firstElementChild;
        if (oldest) layer.removeChild(oldest);
      }

      const card = document.createElement('div');
      card.className = styles.trailCard;
      card.style.zIndex = String(++zCounter);

      const img = document.createElement('img');
      img.src = assetUrl(asset.fallback);
      img.alt = '';
      img.decoding = 'async';
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = 'cover';
      card.appendChild(img);

      const rot = (Math.random() - 0.5) * 12;
      const w = 145;
      const h = 220;

      gsap.set(card, {
        x: x - w / 2,
        y: y - h / 2,
        rotation: rot,
        scale: 0.72,
        opacity: 0,
      });

      layer.appendChild(card);

      const tl = gsap.timeline({
        onComplete: () => {
          if (card.parentNode === layer) layer.removeChild(card);
        },
      });

      tl.to(card, {
        scale: 1,
        opacity: 1,
        duration: 0.34,
        ease: 'power3.out',
      }).to(card, {
        scale: 0.88,
        y: y - h / 2 + 18,
        opacity: 0,
        duration: 0.45,
        delay: 0.35,
        ease: 'power2.in',
      });
    };

    const onMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      // Avoid spawning directly over interactive buttons/links
      if (target && target.closest('a, button')) return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (y < 72) return; // keep below fixed navbar
      const dist = Math.hypot(x - lastX, y - lastY);
      if (dist >= MIN_DISTANCE) {
        lastX = x;
        lastY = y;
        spawn(x, y);
      }
    };

    container.addEventListener('mousemove', onMove, { passive: true });
    return () => container.removeEventListener('mousemove', onMove);
  }, [containerRef, isFine, reducedMotion]);

  if (!isFine || reducedMotion) return null;

  return <div ref={layerRef} className={styles.trailLayer} aria-hidden="true" />;
};
