import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { Monogram, CopperSeal } from './CopperSeal';
import { Schedule } from './Booking.styles';

const key = (d: Date) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-');

function Picker({ calendar }: { calendar: URL }) {
  const { t, i18n } = useTranslation();
  const locale = i18n.resolvedLanguage || i18n.language;
  const [minutes, setMinutes] = useState(15);
  const [offset, setOffset] = useState(0);
  const [picked, setPicked] = useState('');
  const [retry, setRetry] = useState(0);
  const [result, setResult] = useState<{
    query: string;
    slots: string[] | null;
  }>();
  const now = new Date();
  const date = (n: number) =>
    new Date(now.getFullYear(), now.getMonth() + offset, n);
  const start = date(1),
    end = new Date(start.getFullYear(), start.getMonth() + 1, 1);
  const days = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();
  const user = calendar.pathname.split('/')[1];
  const slug = minutes + 'min';
  const link = calendar.origin + '/' + user + '/' + slug;
  const query = new URLSearchParams({
    username: user,
    eventTypeSlug: slug,
    start: start.toISOString(),
    end: end.toISOString(),
  }).toString();
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    let active = true;
    fetch('https://api.cal.com/v2/slots?' + query, {
      headers: { 'cal-api-version': '2024-09-04' },
      signal: controller.signal,
    })
      .then(async (response) => {
        const json = await response.json();
        if (!response.ok || json.status !== 'success' || !json.data)
          throw Error();
        const slots = Object.values<{ start: string }[]>(json.data)
          .flat()
          .map((item) => item.start)
          .sort();
        if (active) setResult({ query, slots });
      })
      .catch(() => {
        if (active) setResult({ query, slots: null });
      })
      .finally(() => clearTimeout(timer));
    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, retry]);
  const slots = result?.query === query ? result.slots : undefined;
  const byDay = new Map<string, string[]>();
  for (const iso of slots ?? []) {
    const d = new Date(iso);
    if (!(d > now && d >= start && d < end)) continue;
    const id = key(d);
    if (!byDay.has(id)) byDay.set(id, []);
    byDay.get(id)!.push(iso);
  }
  const selected = byDay.has(picked) ? picked : [...byDay.keys()][0];
  const times = byDay.get(selected) ?? [];
  const format = (day: Date, options: Intl.DateTimeFormatOptions) =>
    day.toLocaleDateString(locale, options);
  const month = (n: number) =>
    format(new Date(start.getFullYear(), start.getMonth() + n, 1), {
      month: 'long',
      year: 'numeric',
    });
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const clock = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
  });
  return (
    <div className="planner">
      <aside>
        <Monogram />
        <CopperSeal />
        <div>
          <strong>Eduardo Dedios</strong>
          <small>{t('booking.video')}</small>
        </div>
        <div className="length">
          {[15, 30].map((n) => (
            <button
              key={n}
              aria-pressed={minutes === n}
              onClick={() => setMinutes(n)}
            >
              {n} min
            </button>
          ))}
        </div>
      </aside>
      <div className="main">
        <div className="top">
          <span className="meta">{t('reach.book')}</span>
          <button
            className="close"
            aria-label={t('reach.close')}
            onClick={(e) => e.currentTarget.closest('dialog')?.close()}
          >
            ×
          </button>
        </div>
        <div className="columns">
          <div className="dates">
            <div className="month">
              <strong aria-live="polite">{month(0)}</strong>
              <button
                aria-label={month(-1)}
                disabled={!offset}
                onClick={() => setOffset(offset - 1)}
              >
                ‹
              </button>
              <button
                aria-label={month(1)}
                onClick={() => setOffset(offset + 1)}
              >
                ›
              </button>
            </div>
            <div className="grid">
              {Array.from({ length: 7 }, (_, i) => (
                <small key={i}>
                  {format(new Date(2024, 0, 1 + i), {
                    weekday: 'short',
                  }).replace('.', '')}
                </small>
              ))}
              {Array.from({ length: days }, (_, i) => {
                const day = date(i + 1),
                  id = key(day);
                return (
                  <button
                    key={id}
                    style={
                      i === 0
                        ? { gridColumnStart: ((start.getDay() + 6) % 7) + 1 }
                        : undefined
                    }
                    disabled={!byDay.has(id)}
                    aria-label={format(day, { dateStyle: 'full' })}
                    aria-pressed={selected === id}
                    onClick={() => setPicked(id)}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
            <small className="zone">◎ &nbsp;{zone.replace(/_/g, ' ')}</small>
          </div>
          <div className="times" key={selected + slug}>
            <strong aria-live="polite">
              {times.length
                ? format(new Date(times[0]), {
                    weekday: 'short',
                    day: 'numeric',
                    month: 'short',
                  })
                : t('booking.times')}
            </strong>
            {times.length ? (
              <div className="list">
                {times.map((iso) => (
                  <a
                    key={iso}
                    target="_blank"
                    rel="noreferrer"
                    href={
                      link +
                      '?' +
                      new URLSearchParams({
                        date: selected,
                        slot: iso,
                        theme: 'dark',
                      })
                    }
                  >
                    {clock.format(new Date(iso))} <span>↗</span>
                  </a>
                ))}
              </div>
            ) : (
              <div role="status">
                {slots === undefined ? (
                  t('booking.wait')
                ) : slots === null ? (
                  <button
                    onClick={() => {
                      setResult(undefined);
                      setRetry(retry + 1);
                    }}
                  >
                    {t('chat.retry')} ↻
                  </button>
                ) : (
                  t('booking.none')
                )}
              </div>
            )}
          </div>
        </div>
        <footer>
          <span>{t('booking.hint')}</span>
          <a href={link} target="_blank" rel="noreferrer">
            Cal.com ↗
          </a>
        </footer>
      </div>
    </div>
  );
}

export default function Booking({ calendar }: { calendar: URL }) {
  const { t } = useTranslation();
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => {
          setOpen(true);
          ref.current?.showModal();
        }}
      >
        {t('reach.book')} ↗
      </button>
      {createPortal(
        <Schedule
          ref={ref}
          aria-label={t('reach.book')}
          onClose={() => setOpen(false)}
          onTouchStart={(e) => e.stopPropagation()}
          onTouchEnd={(e) => e.stopPropagation()}
        >
          {open && <Picker calendar={calendar} />}
        </Schedule>,
        document.body,
      )}
    </>
  );
}
