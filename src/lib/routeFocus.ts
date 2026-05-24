// Route-change focus management.
// On every path change, find the first <h1> in <main> and focus it. Also
// announce the heading via a polite live region so SR users hear the page
// identity without losing their place in the DOM.

import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';

const LIVE_REGION_ID = 'route-announce';

const ensureLiveRegion = (): HTMLElement => {
  let el = document.getElementById(LIVE_REGION_ID);
  if (el) return el;
  el = document.createElement('div');
  el.id = LIVE_REGION_ID;
  el.setAttribute('role', 'status');
  el.setAttribute('aria-live', 'polite');
  el.setAttribute('aria-atomic', 'true');
  // Visually hidden but reachable by assistive tech.
  Object.assign(el.style, {
    position: 'absolute',
    width: '1px',
    height: '1px',
    margin: '-1px',
    padding: '0',
    overflow: 'hidden',
    clip: 'rect(0 0 0 0)',
    whiteSpace: 'nowrap',
    border: '0',
  });
  document.body.appendChild(el);
  return el;
};

export function useRouteFocus(): void {
  const { pathname } = useLocation();
  const firstRender = useRef(true);

  useEffect(() => {
    // Skip the initial render — the page just loaded; the browser already
    // has the right starting focus.
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    // Defer one frame so the new route has actually rendered.
    const raf = requestAnimationFrame(() => {
      const main = document.getElementById('main');
      const h1 = main?.querySelector<HTMLElement>('h1');
      if (h1) {
        // Make it focusable without exposing it to keyboard tab order.
        if (!h1.hasAttribute('tabindex')) h1.setAttribute('tabindex', '-1');
        h1.focus({ preventScroll: false });

        // Announce after focus moves so the SR reads the new heading.
        const live = ensureLiveRegion();
        live.textContent = '';
        // Re-set on a microtask so SRs detect the change.
        Promise.resolve().then(() => {
          live.textContent = h1.textContent ?? '';
        });
      }
    });

    return () => cancelAnimationFrame(raf);
  }, [pathname]);
}
