import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Lenis from 'lenis';
import { StudioProvider } from './hooks/useStudio';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useMediaQuery } from './hooks/useMediaQuery';
import { Intro } from './components/Intro/Intro';
import { Navigation } from './components/Navigation/Navigation';
import { CustomCursor } from './components/CustomCursor/CustomCursor';
import { PageTransition } from './components/PageTransition/PageTransition';
import { VideoPlayer } from './components/VideoPlayer/VideoPlayer';
import { Footer } from './components/Footer/Footer';
import { Home } from './pages/Home/Home';
import { ProjectPage } from './pages/Project/Project';
import { Archive } from './pages/Archive/Archive';
import { NotFound } from './pages/NotFound/NotFound';

const AppShell: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 900px)');

  useEffect(() => {
    if (reducedMotion || !isDesktop) return;
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion, isDesktop]);

  return (
    <>
      <Intro onComplete={() => {}} />
      <CustomCursor />
      <PageTransition />
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/:slug" element={<ProjectPage />} />
        <Route path="/archive" element={<Archive />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <VideoPlayer />
    </>
  );
};

export const App: React.FC = () => (
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <StudioProvider>
      <AppShell />
    </StudioProvider>
  </BrowserRouter>
);

export default App;
