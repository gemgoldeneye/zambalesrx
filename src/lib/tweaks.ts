// Dev-mode display preferences.
// Drives the <html data-palette / data-density / data-theme> attributes that
// the design tokens read from. Persisted to localStorage so reviewers don't
// have to reconfigure on every refresh.

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type Palette = 'blue' | 'teal' | 'sun' | 'coral';
export type Density = 'compact' | 'regular' | 'comfy';
export type Lang = 'en' | 'tl';

type TweakState = {
  palette: Palette;
  density: Density;
  dark: boolean;
  language: Lang;
  panelOpen: boolean;

  setPalette: (p: Palette) => void;
  setDensity: (d: Density) => void;
  setDark: (v: boolean) => void;
  setLanguage: (l: Lang) => void;
  setPanelOpen: (v: boolean) => void;
  reset: () => void;
};

const DEFAULTS = {
  palette: 'blue' as Palette,
  density: 'regular' as Density,
  dark: false,
  language: 'en' as Lang,
  panelOpen: false,
};

export const useTweaks = create<TweakState>()(
  persist(
    (set) => ({
      ...DEFAULTS,
      setPalette: (palette) => set({ palette }),
      setDensity: (density) => set({ density }),
      setDark: (dark) => set({ dark }),
      setLanguage: (language) => set({ language }),
      setPanelOpen: (panelOpen) => set({ panelOpen }),
      reset: () => set(DEFAULTS),
    }),
    {
      name: 'zambalesrx.tweaks',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
