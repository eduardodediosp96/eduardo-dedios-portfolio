import { useEffect, useRef } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { chooseLanguage } from '../../i18n';
import { TOURS } from './tours';

// A guided tour, opened inside the portfolio instead of in a separate page.
//
// The tour itself stays a set of static files under public/ (see public/tours/CLAUDE.md): its
// page, public/<project>/index.html, is the single source of its screens and styles, and still
// works on its own. Here the page is read and mounted into a shadow root, so the tour's global
// CSS and the shipped product CSS it carries never touch the portfolio, and the portfolio's
// never touch them. The step lives in this route's query (#/tour/fashi?s=sala-2), replaced in
// place, so the browser's Back leaves the tour in one press.

type TourHandle = { destroy(): void };
type Router = {
  get(): string;
  set(key: string): void;
  replace(key: string): void;
  listen(cb: () => void): () => void;
};

const FONTS =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400;1,500;1,600&family=Inter:wght@300;400;500;600;700&display=swap';

// @font-face does not work from inside a shadow root: the tour's fonts load on the document.
function ensureFonts() {
  if (document.querySelector(`link[href="${FONTS}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = FONTS;
  document.head.appendChild(link);
}

function hashRouter(id: string): Router {
  const listeners = new Set<() => void>();
  const read = () => new URLSearchParams(window.location.hash.split('?')[1] ?? '').get('s') ?? '';
  const write = (key: string) =>
    window.history.replaceState(window.history.state, '', `#/tour/${id}?s=${encodeURIComponent(key)}`);
  return {
    get: read,
    replace: write,
    set(key) {
      write(key);
      listeners.forEach((cb) => cb());
    },
    listen(cb) {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
  };
}

export default function Tour() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { i18n } = useTranslation();
  const hostRef = useRef<HTMLDivElement>(null);
  const base = TOURS[id];

  useEffect(() => {
    const hostEl = hostRef.current;
    if (!base || !hostEl) return;
    let closed = false;
    let tour: TourHandle | undefined;
    const shadow = hostEl.shadowRoot ?? hostEl.attachShadow({ mode: 'open' });
    // Each mount writes into its own box, which cleanup removes: a load still in flight from an
    // earlier mount (React StrictMode mounts twice) lands in a detached box, not in the tour.
    const box = document.createElement('div');
    box.style.display = 'contents';
    shadow.appendChild(box);
    ensureFonts();
    // Leaving: back to where the visitor came from, or home when the tour was opened directly.
    const startIdx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    const onExit = () => (startIdx > 0 ? navigate(-1) : navigate('/'));

    (async () => {
      const baseUrl = new URL(`${import.meta.env.BASE_URL}${base}`, window.location.href);
      const html = await (await fetch(new URL('index.html', baseUrl))).text();
      const doc = new DOMParser().parseFromString(html, 'text/html');

      // Nothing the portfolio sets (font, colour, line-height) inherits into the tour.
      const reset = document.createElement('style');
      reset.textContent = ':host{all:initial;display:block}';
      box.appendChild(reset);
      const loads: Promise<unknown>[] = [];
      doc.head.querySelectorAll('link[rel="stylesheet"], style').forEach((node) => {
        if (node instanceof HTMLLinkElement) {
          const href = node.getAttribute('href') ?? '';
          if (href.includes('fonts.googleapis')) return;
          const link = document.createElement('link');
          link.rel = 'stylesheet';
          link.href = new URL(href, baseUrl).href;
          loads.push(new Promise((ok) => ((link.onload = ok), (link.onerror = ok))));
          box.appendChild(link);
        } else {
          const style = document.createElement('style');
          style.textContent = (node.textContent ?? '').replace(/:root\b/g, ':host');
          box.appendChild(style);
        }
      });
      const screens = document.importNode(doc.getElementById('screens')!, true);
      box.appendChild(screens);
      const root = document.createElement('div');
      root.className = 'tour-root';
      box.appendChild(root);

      const defPath = doc.querySelector('meta[name="tour-definition"]')?.getAttribute('content') ?? '';
      const engineUrl = new URL(`${import.meta.env.BASE_URL}tours/engine/tour.js`, window.location.href).href;
      const [{ startTour }, { default: def }] = await Promise.all([
        import(/* @vite-ignore */ engineUrl),
        import(/* @vite-ignore */ new URL(defPath, baseUrl).href),
        ...loads,
      ]);
      if (closed) return;
      tour = startTour(def, {
        root,
        screensRoot: screens,
        lang: i18n.language,
        router: hashRouter(id),
        onExit,
        // Same path as the portfolio's own picker: persist the choice, then change the language
        // (which re-mounts this tour through the effect's i18n.language dependency).
        onLanguageChange: (next: string) => chooseLanguage(next),
      });
      hostEl.classList.add('ready');
    })();

    return () => {
      closed = true;
      tour?.destroy();
      box.remove();
      hostEl.classList.remove('ready');
    };
    // Re-mount when the chosen language changes: the in-tour picker calls i18n.changeLanguage,
    // the tour rebuilds its chrome and narration in the new language, and the step — which lives
    // in the hash — is preserved across the remount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [base, id, i18n.language]);

  if (!base) return <Navigate to="/" replace />;
  return <div ref={hostRef} className="tour-host" />;
}
