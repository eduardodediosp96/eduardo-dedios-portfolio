import GuidedChat from './GuidedChat';
import { CopperSeal, Monogram } from './CopperSeal';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import qr from 'qrcode-generator';
import { useCopyToClipboard } from '@hooks/useCopyToClipboard';
import { ContactLayout } from './Contact.styles';

import Booking from './Booking';
const email = 'eduardodediosp96@gmail.com';
const linkedin = 'https://www.linkedin.com/in/eduardo-dedios-a480151a6/';
const vcard = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  'N:Dedios;Eduardo;;;',
  'FN:Eduardo Dedios',
  'TITLE:Senior Full-Stack Engineer',
  'EMAIL:' + email,
  'URL:' + linkedin,
  'END:VCARD',
  '',
].join('\r\n');
const download = 'data:text/vcard;charset=utf-8,' + encodeURIComponent(vcard);
const code = qr(0, 'M');
code.addData(vcard);
code.make();
// Keep four unobstructed modules around the code at every rendered size.
const quietZone = 4;
const qrSize = code.getModuleCount() + quietZone * 2;

function copperQr() {
  const modules: string[] = [];
  for (let row = 0; row < code.getModuleCount(); row++) {
    for (let col = 0; col < code.getModuleCount(); col++) {
      if (code.isDark(row, col)) {
        modules.push(`M${col + quietZone} ${row + quietZone}h1v1h-1z`);
      }
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${qrSize} ${qrSize}" shape-rendering="crispEdges">
    <defs><linearGradient id="copper" x2="1" y2="1">
      <stop stop-color="#ce885e"/>
      <stop offset=".44" stop-color="#efb88c"/>
      <stop offset="1" stop-color="#ce895e"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#copper)"/>
    <path fill="#101116" d="${modules.join('')}"/>
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
const image = copperQr();

function publicLink(value: string | undefined, hosts: string[]) {
  if (!value) return;
  try {
    const url = new URL(value);
    if (
      url.protocol === 'https:' &&
      hosts.includes(url.host) &&
      url.pathname !== '/' &&
      !url.username &&
      !url.password
    )
      return url;
  } catch {
    return;
  }
}
const calendar =
  publicLink(import.meta.env.VITE_CAL_URL, ['cal.com', 'www.cal.com']) ??
  new URL('https://cal.com/eduardo-dedios-dxeygw');

function BusinessCard({ zoom }: { zoom: () => void }) {
  const { t } = useTranslation();
  const [back, setBack] = useState(false);
  const card = useRef<HTMLButtonElement>(null);
  function resetTilt() {
    card.current?.removeAttribute('style');
    card.current?.classList.remove('moving');
  }
  function turn(reverse: boolean) {
    resetTilt();
    setBack(reverse);
  }
  return (
    <div className="gallery">
      <button
        className="card"
        data-back={back}
        aria-label={t(back ? 'reach.front' : 'reach.back')}
        ref={card}
        onPointerMove={(event) => {
          if (
            event.pointerType === 'touch' ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
          )
            return;
          const button = event.currentTarget;
          const bounds = button.parentElement!.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width;
          const y = (event.clientY - bounds.top) / button.offsetHeight;
          button.classList.add('moving');
          button.style.setProperty('--rx', (0.5 - y) * 14 + 'deg');
          button.style.setProperty('--ry', (x - 0.5) * 20 + 'deg');
          button.style.setProperty('--hue', (x - 0.5) * 42 + 'deg');
          button.style.setProperty('--mx', x * 100 + '%');
        }}
        onPointerLeave={resetTilt}
        onClick={() => turn(!back)}
      >
        <span className="face front" aria-hidden={back}>
          <CopperSeal />
          <span className="row">
            <Monogram />
            <span className="label">LIMA · PE</span>
          </span>
          <span className="middle">
            <strong>Eduardo Dedios</strong>
            <span className="role">Senior Full-Stack Engineer</span>
          </span>
          <span className="label">ES / EN · UTC−5</span>
        </span>
        <span className="face back" aria-hidden={!back}>
          <CopperSeal />
          <span className="identity">
            <Monogram />
            <span>
              <strong>
                Eduardo
                <br />
                Dedios
              </strong>
              <span className="role">
                Senior Full-Stack
                <br />
                Engineer
              </span>
            </span>
            <span className="label">{t('reach.scan')}</span>
          </span>
          <img
            alt=""
            src={image}
            style={{
              width: `round(down, 45cqw, ${qrSize}px)`,
              height: 'auto',
              aspectRatio: '1',
            }}
          />
        </span>
      </button>
      <div className="switch">
        <button aria-pressed={!back} onClick={() => turn(false)}>
          {t('reach.front')}
        </button>
        <button aria-pressed={back} onClick={() => turn(true)}>
          {t('reach.back')}
        </button>
        <button onClick={zoom}>{t('reach.zoom')} ⤢</button>
      </div>
    </div>
  );
}

const limaTime = new Intl.DateTimeFormat('es-PE', {
  timeZone: 'America/Lima',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});
function Clock() {
  const [time, setTime] = useState(() => limaTime.format());
  useEffect(() => {
    const timer = setInterval(() => setTime(limaTime.format()), 15000);
    return () => clearInterval(timer);
  }, []);
  return <small>Lima · {time} · ES / EN</small>;
}

export default function Contact() {
  const { t } = useTranslation();
  const copy = useCopyToClipboard();
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <ContactLayout>
      <div>
        <Clock />
        <h1>
          {t('reach.start')}
          <br />
          <em>{t('reach.end')}</em>
        </h1>
        <p>{t('reach.intro')}</p>
        <div className="actions">
          <Booking calendar={calendar} />
          <GuidedChat email={email} />
        </div>
        <div className="secondary">
          <a href={linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <button onClick={() => copy(email)}>{t('copy')} ⧉</button>
          <a href={download} download="Eduardo-Dedios.vcf">
            {t('reach.save')} ↓
          </a>
        </div>
      </div>
      <BusinessCard zoom={() => dialog.current?.showModal()} />
      <dialog ref={dialog} aria-label={t('reach.zoom')}>
        <div className="row">
          <strong>Eduardo Dedios</strong>
          <button onClick={() => dialog.current?.close()}>
            {t('reach.close')} ×
          </button>
        </div>
        <img src={image} alt={t('reach.scan')} />
      </dialog>
    </ContactLayout>
  );
}
