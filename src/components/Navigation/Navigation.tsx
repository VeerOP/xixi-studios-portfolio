import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_CONTACT } from '../../data/studio';
import styles from './Navigation.module.css';

export const Navigation: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className={styles.nav}>
        <div className={styles.inner}>
          <Link to="/" className={styles.brand} aria-label="XIXI Studios Home">
            <span className={styles.brandTick} aria-hidden="true" />
            <span>XIXI STUDIOS</span>
          </Link>

          <nav className={styles.links} aria-label="Primary">
            <button type="button" onClick={() => scrollToSection('work')} className={styles.link}>
              Work
            </button>
            <Link
              to="/archive"
              className={`${styles.link} ${location.pathname === '/archive' ? styles.linkActive : ''}`}
            >
              Archive
            </Link>
            <button type="button" onClick={() => scrollToSection('studio')} className={styles.link}>
              Studio
            </button>
            <button type="button" onClick={() => scrollToSection('contact')} className={styles.link}>
              Contact
            </button>
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className={styles.cta}
            >
              <span>Start a Project</span>
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </button>

            <button
              type="button"
              className={styles.menuBtn}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className={styles.drawer} role="dialog" aria-label="Mobile Navigation">
          <div className={styles.drawerLinks}>
            <button type="button" onClick={() => scrollToSection('work')} className={styles.drawerLink}>
              Work
            </button>
            <Link to="/archive" className={styles.drawerLink}>
              Archive
            </Link>
            <button type="button" onClick={() => scrollToSection('reels')} className={styles.drawerLink}>
              Reels
            </button>
            <button type="button" onClick={() => scrollToSection('studio')} className={styles.drawerLink}>
              Studio
            </button>
            <button type="button" onClick={() => scrollToSection('contact')} className={styles.drawerLink}>
              Contact
            </button>
          </div>
          <div className={styles.drawerMeta}>
            <span>{STUDIO_CONTACT.location}</span>
            <a href={`mailto:${STUDIO_CONTACT.email}`}>{STUDIO_CONTACT.email}</a>
          </div>
        </div>
      )}
    </>
  );
};
