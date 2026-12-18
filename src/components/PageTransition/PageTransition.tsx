import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import styles from './PageTransition.module.css';

export const PageTransition: React.FC = () => {
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    setActive(true);
    const id = window.setTimeout(() => setActive(false), 320);
    return () => window.clearTimeout(id);
  }, [location.pathname, reducedMotion]);

  if (reducedMotion) return null;
  return <div className={`${styles.curtain} ${active ? styles.active : ''}`} aria-hidden="true" />;
};
