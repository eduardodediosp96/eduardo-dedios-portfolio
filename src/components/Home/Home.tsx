import { useCallback, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import Contact from './Contact';
import HeroCanvas from './HeroCanvas';
import { chapters, chapterUrl, type Chapter } from './chapters';
import { Stage, Panel, Controls, Actions, Marks } from './Home.styles';

function Shopify() {
  const { t } = useTranslation();
  return (
    <>
      <Marks>
        <img src="/brands/shopify.svg" alt="Shopify" />
      </Marks>
      <h1>
        {t('shopify.heading')} <em>Shopify</em>
      </h1>
      <p>{t('shopify.intro')}</p>
      <div className="products">
        <a
          className="product"
          href={`${import.meta.env.BASE_URL}revenuehunt/index.html`}
          target="_blank"
          rel="noreferrer"
        >
          <img
            className="logo"
            src="/brands/revenuehunt.svg"
            alt="RevenueHunt"
          />
          <p className="desc">{t('shopify.rhDesc')}</p>
          <div className="tags">
            {['React', 'Remix', 'Polaris', 'GraphQL', 'PostgreSQL'].map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
          <span className="go">{t('shopify.more')} ↗</span>
        </a>
        {/* The guided tour opens inside the app (components/Tour), not in a new tab. */}
        <Link className="product" to="/tour/fashi">
          <img className="logo" src="/brands/fashi.svg" alt="Fashi" />
          <p className="desc">{t('shopify.fashiDesc')}</p>
          <div className="tags">
            {[
              'React Router',
              'App Bridge',
              'Prisma',
              'PostgreSQL',
              'Theme extension',
            ].map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
          <span className="go">{t('shopify.more')} ↗</span>
        </Link>
      </div>
    </>
  );
}

function Content({ chapter }: { chapter: Chapter }) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  switch (chapter) {
    case 'home':
      return (
        <>
          <small>
            {t('role')} · {t('city')}
          </small>
          <h1>
            Eduardo <em>Dedios</em>
          </h1>
          <p>{t('intro')}</p>
          <Actions>
            <button onClick={() => navigate(chapterUrl('experience'))}>
              {t('experience')} ↓
            </button>
            <button onClick={() => navigate(chapterUrl('contact'))}>
              {t('contact')}
            </button>
          </Actions>
        </>
      );
    case 'experience':
      return (
        <>
          <Marks>
            BCP / <img src="/brands/salesforce.svg" alt="Salesforce" />{' '}
            Salesforce
          </Marks>
          <h1>
            {t('background')} <em>{t('stack')}</em>
          </h1>
          <p>{t('path')}</p>
          <p>{t('sales')}</p>
        </>
      );
    case 'shopify':
      return <Shopify />;
    case 'product':
      return (
        <>
          <Marks>
            <img src="/brands/phynd.ico" alt="" /> Phynd · {t('tv')}
          </Marks>
          <h1>
            {t('work')} <em>{t('engineering')}</em>
          </h1>
          <p>{t('phynd')}</p>
          <p>{t('rank')}</p>
        </>
      );
    case 'accessibility':
      return (
        <>
          <small>{t('chapters.accessibility')}</small>
          <h1>
            {t('focus')} <em>{t('target')}</em>
          </h1>
          <p>{t('detail')}</p>
          <p>{t('principle')}</p>
        </>
      );
    case 'contact':
      return <Contact />;
  }
}

export default function Home({ chapter }: { chapter: Chapter }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const panel = useRef<HTMLElement>(null);
  const index = chapters.indexOf(chapter);
  const start = useRef<[number, number]>();
  const move = useCallback(
    (delta: number) => {
      const target = chapters[index + delta];
      if (target) navigate(chapterUrl(target));
    },
    [index, navigate],
  );
  useEffect(() => {
    const area = panel.current!;
    area.scrollTop = 0;
    const changed = performance.now();
    let last = 0;
    const wheel = (event: WheelEvent) => {
      const now = performance.now(),
        gap = now - last;
      last = now;
      if (
        document.querySelector('dialog[open]') ||
        event.ctrlKey ||
        gap < 150 ||
        now - changed < 650 ||
        Math.abs(event.deltaY) < 5
      )
        return;
      const down = event.deltaY > 0;
      if (
        down
          ? area.scrollTop + area.clientHeight >= area.scrollHeight - 1
          : area.scrollTop <= 0
      )
        move(down ? 1 : -1);
    };
    const keys = (e: KeyboardEvent) => {
      if (
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        document.querySelector('dialog[open]') ||
        e.target instanceof HTMLSelectElement
      )
        return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        move(e.key === 'ArrowRight' ? 1 : -1);
      }
    };
    area.addEventListener('wheel', wheel, { passive: true });
    window.addEventListener('keydown', keys);
    return () => {
      area.removeEventListener('wheel', wheel);
      window.removeEventListener('keydown', keys);
    };
  }, [move]);
  return (
    <Stage data-chapter={chapter}>
      <HeroCanvas chapter={chapter} />
      <Panel
        ref={panel}
        aria-live="polite"
        tabIndex={0}
        onTouchStart={(e) => {
          const point = e.touches[0];
          start.current = [point.clientX, point.clientY];
        }}
        onTouchEnd={(e) => {
          if (!start.current) return;
          const point = e.changedTouches[0],
            dx = start.current[0] - point.clientX;
          if (
            Math.abs(dx) > 60 &&
            Math.abs(dx) > Math.abs(start.current[1] - point.clientY)
          )
            move(dx > 0 ? 1 : -1);
        }}
      >
        <article key={chapter} data-chapter={chapter}>
          <Content chapter={chapter} />
        </article>
      </Panel>
      <Controls>
        <span>
          {String(index + 1).padStart(2, '0')} / 06 · {t('chapters.' + chapter)}
        </span>
        <progress
          aria-label={t('chapters.label')}
          max={chapters.length}
          value={index + 1}
        />
        <button
          aria-label={t('chapters.previous')}
          disabled={!index}
          onClick={() => move(-1)}
        >
          ←
        </button>
        <button
          aria-label={t('chapters.next')}
          disabled={index === chapters.length - 1}
          onClick={() => move(1)}
        >
          →
        </button>
      </Controls>
    </Stage>
  );
}
