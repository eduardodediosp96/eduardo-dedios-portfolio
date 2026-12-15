import { useLayoutEffect, useEffect, useRef, useState, useId } from 'react';
import { useTranslation } from 'react-i18next';
import { chooseLanguage } from '../../../i18n';
import {
  languages,
  visitor,
  languageLabel,
  languageCountry,
  countryName,
} from '../../../visitor';
import { LocaleBox, Options } from './Sidebar.styles';

const flags = import.meta.glob<string>(
  '/node_modules/flag-icons/flags/4x3/*.svg',
  { query: '?url', import: 'default' },
);

function Flag({ country }: { country: string }) {
  const [url, setUrl] = useState('');
  useEffect(() => {
    let active = true;
    const load =
      flags[
        '/node_modules/flag-icons/flags/4x3/' + country.toLowerCase() + '.svg'
      ];
    if (load)
      void load()
        .then((src) => {
          if (active) setUrl(src);
        })
        .catch(() => {});
    return () => {
      active = false;
    };
  }, [country]);
  return url ? (
    <img src={url} alt="" width="20" height="15" data-country={country} />
  ) : null;
}

const codes = [...Object.keys(languages), 'auto'];

export default function LanguagePicker() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const pendingFocus = useRef<HTMLButtonElement>();
  useLayoutEffect(() => {
    if (open) pendingFocus.current?.focus();
    pendingFocus.current = undefined;
  }, [open]);
  const id = useId();
  const current = i18n.language;
  const region = languageCountry(current);
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  function select(code: string) {
    chooseLanguage(code);
    setOpen(false);
    trigger.current?.focus();
  }
  return (
    <LocaleBox
      ref={box}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          trigger.current?.focus();
          return;
        }
        if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
        e.preventDefault();
        const buttons = Array.from(
          box.current!.querySelectorAll<HTMLButtonElement>(
            '[role=group] button',
          ),
        );
        const currentIndex = buttons.indexOf(e.target as HTMLButtonElement);
        let next = currentIndex + (e.key === 'ArrowDown' ? 1 : -1);
        if (e.key === 'Home') next = 0;
        if (e.key === 'End' || (currentIndex === -1 && e.key === 'ArrowUp'))
          next = codes.length - 1;
        const target = buttons[(next + codes.length) % codes.length];
        if (open) target.focus();
        else {
          pendingFocus.current = target;
          setOpen(true);
        }
      }}
    >
      {visitor.country && (
        <div className="location" title={t('regionHint')}>
          {t('visiting')}{' '}
          <strong>
            <Flag country={visitor.country} />
            {countryName(visitor.country, current)}
          </strong>
        </div>
      )}
      <button
        type="button"
        className="trigger"
        aria-label={t('language') + ' · ' + languageLabel(current)}
        aria-expanded={open}
        aria-controls={id}
        ref={trigger}
        onClick={() => setOpen(!open)}
      >
        <Flag key={region} country={region} />
        <span lang={current}>{languageLabel(current)}</span>
        <i aria-hidden="true">{open ? '▴' : '▾'}</i>
      </button>
      <Options id={id} hidden={!open} role="group" aria-label={t('language')}>
        {codes.map((code) => (
          <button
            type="button"
            key={code}
            onClick={() => select(code)}
            aria-pressed={code === current}
          >
            {code === 'auto' ? (
              <>
                <i aria-hidden="true">◎</i>
                {t('autoLanguage')}
              </>
            ) : (
              <>
                <Flag country={languageCountry(code)} />
                <span lang={code}>{languageLabel(code)}</span>
              </>
            )}
            {code === current && <i aria-hidden="true">✓</i>}
          </button>
        ))}
      </Options>
    </LocaleBox>
  );
}
