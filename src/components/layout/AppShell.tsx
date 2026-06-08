// AppShell — left sidebar console + content column + footer.
// Routes mount under this shell; the shell never re-mounts on navigation.
// The /login route renders without the sidebar (centered auth layout).

import { Outlet, useLocation } from 'react-router';
import { useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { TweaksPanel } from '@/components/dev/TweaksPanel';
import { useTweaks } from '@/lib/tweaks';
import { useRouteFocus } from '@/lib/routeFocus';
import { useT } from '@/i18n';

// `import.meta.env.DEV` is statically true/false per Vite build mode.
// In production the `&& <TweaksPanel />` branch is dead code; Rollup tree-shakes
// the import as long as we don't reference TweaksPanel anywhere else.
const IS_DEV = import.meta.env.DEV;

export function AppShell() {
  const palette = useTweaks((s) => s.palette);
  const density = useTweaks((s) => s.density);
  const dark = useTweaks((s) => s.dark);
  const language = useTweaks((s) => s.language);
  const t = useT();

  useEffect(() => {
    const html = document.documentElement;
    html.dataset.palette = palette;
    html.dataset.density = density;
    html.dataset.theme = dark ? 'dark' : 'light';
    html.lang = language === 'tl' ? 'tl' : 'en';
  }, [palette, density, dark, language]);

  useRouteFocus();

  const { pathname } = useLocation();
  const isLogin = pathname === '/login';

  if (isLogin) {
    return (
      <div className="app app-auth">
        <a href="#main" className="skip-link">
          {t.nav.skipToContent}
        </a>

        <main id="main" className="auth-main">
          <Outlet />
        </main>

        <footer className="foot">
          <b>{t.app.name}</b> · {t.app.footerSuffix}
        </footer>

        {IS_DEV && <TweaksPanel />}
      </div>
    );
  }

  return (
    <div className="app shell">
      <a href="#main" className="skip-link">
        {t.nav.skipToContent}
      </a>

      <Sidebar />

      <div className="shell-main">
        <main id="main" className="main">
          <Outlet />
        </main>

        <footer className="foot">
          <b>{t.app.name}</b> · {t.app.footerSuffix}
        </footer>
      </div>

      {IS_DEV && <TweaksPanel />}
    </div>
  );
}
