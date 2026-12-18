import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { REELS, ReelItem } from '../data/reels';

export type CursorState = 'default' | 'view' | 'play' | 'drag' | 'close';

interface StudioContextValue {
  cursorState: CursorState;
  setCursorState: (s: CursorState) => void;
  activeReel: ReelItem | null;
  openReel: (reelIdOrSlug: string) => void;
  closeReel: () => void;
  nextReel: () => void;
  prevReel: () => void;
  registerVideo: (el: HTMLVideoElement | null) => void;
  playExclusiveVideo: (el: HTMLVideoElement | null) => void;
  inquiryPreselectedService: string | null;
  setInquiryPreselectedService: (s: string | null) => void;
  inquiryProjectNote: string | null;
  setInquiryProjectNote: (s: string | null) => void;
}

const StudioContext = createContext<StudioContextValue | null>(null);

export const StudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cursorState, setCursorState] = useState<CursorState>('default');
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);
  const [inquiryPreselectedService, setInquiryPreselectedService] = useState<string | null>(null);
  const [inquiryProjectNote, setInquiryProjectNote] = useState<string | null>(null);
  const videosRef = useRef<Set<HTMLVideoElement>>(new Set());

  const registerVideo = useCallback((el: HTMLVideoElement | null) => {
    if (!el) return;
    videosRef.current.add(el);
  }, []);

  const playExclusiveVideo = useCallback((target: HTMLVideoElement | null) => {
    videosRef.current.forEach((v) => {
      if (v !== target && !v.paused) {
        v.pause();
      }
    });
    if (target && target.paused) {
      target.play().catch(() => {});
    }
  }, []);

  // Pause all background videos when tab is hidden
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        videosRef.current.forEach((v) => {
          if (!v.paused) v.pause();
        });
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const openReel = useCallback((idOrSlug: string) => {
    const found = REELS.find((r) => r.id === idOrSlug || r.projectSlug === idOrSlug) || REELS[0];
    videosRef.current.forEach((v) => {
      if (!v.paused) v.pause();
    });
    setActiveReel(found);
  }, []);

  const closeReel = useCallback(() => {
    setActiveReel(null);
    setCursorState('default');
  }, []);

  const nextReel = useCallback(() => {
    if (!activeReel) return;
    const idx = REELS.findIndex((r) => r.id === activeReel.id);
    setActiveReel(REELS[(idx + 1) % REELS.length]);
  }, [activeReel]);

  const prevReel = useCallback(() => {
    if (!activeReel) return;
    const idx = REELS.findIndex((r) => r.id === activeReel.id);
    setActiveReel(REELS[(idx - 1 + REELS.length) % REELS.length]);
  }, [activeReel]);

  return (
    <StudioContext.Provider
      value={{
        cursorState,
        setCursorState,
        activeReel,
        openReel,
        closeReel,
        nextReel,
        prevReel,
        registerVideo,
        playExclusiveVideo,
        inquiryPreselectedService,
        setInquiryPreselectedService,
        inquiryProjectNote,
        setInquiryProjectNote,
      }}
    >
      {children}
    </StudioContext.Provider>
  );
};

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) throw new Error('useStudio must be used inside StudioProvider');
  return ctx;
}
