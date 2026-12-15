import styled from '@emotion/styled';
export const ContactLayout = styled.div`
  display: grid;
  grid-template-columns: 43% 53%;
  gap: 4%;
  align-items: center;
  h1 {
    font-size: clamp(40px, 4.7vw, 82px);
  }
  .actions,
  .secondary,
  .switch,
  .row {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }
  .actions {
    margin-top: 28px;
  }
  .actions > * {
    border-radius: 10px;
    border: 1px solid #ffffff35;
    padding: 14px 16px;
    font-size: 15px;
  }
  .actions > *:first-child {
    background: var(--accent);
    color: #080d15;
    font-weight: bold;
  }
  .secondary {
    margin-top: 22px;
    gap: 16px;
    font-size: 14px;
    color: #b0bdd1;
  }
  .gallery {
    perspective: 1500px;
    position: relative;
  }
  .gallery:before {
    content: '';
    position: absolute;
    inset: -10% -3%;
    background: radial-gradient(ellipse, #c68e3430, transparent 67%);
    pointer-events: none;
  }
  .card[data-back='true'] {
    --flip: 180deg;
  }
  .card {
    position: relative;
    width: 100%;
    aspect-ratio: 1.68;
    display: block;
    container-type: inline-size;
    transform-style: preserve-3d;
    transition: transform 0.72s cubic-bezier(0.22, 0.72, 0.2, 1);
    text-align: left;
    color: #fff;
    transform: rotateX(var(--rx, 0deg)) rotateY(calc(var(--flip, 0deg) + var(--ry, 0deg)));
    border-radius: 22px;
  }

  @media (prefers-reduced-motion: no-preference) {
    .card.moving {
      transition: transform 0.13s ease-out;
    }
  }
  .face {
    position: absolute;
    inset: 0;
    display: flex;
    isolation: isolate;
    overflow: hidden;
    backface-visibility: hidden;
    border: 1px solid #c28a69;
    border-radius: 4.4cqw;
    background:
      radial-gradient(ellipse at 86% 42%, #613e3155, transparent 54%),
      repeating-linear-gradient(160deg, #ffffff04 0 0.5px, #0001 0.7px 1.9px),
      linear-gradient(120deg, #272a30, #0c1017 46%, #1a1415 86%, #352520);
    box-shadow:
      inset 0 1px 1px #f1b4766e,
      0 20px 44px #0007;
    color: #f9e4d5;
    padding: 6.4cqw;
  }
  .face:before,
  .face:after {
    content: '';
    position: absolute;
    pointer-events: none;
  }
  .face:before {
    inset: 1.5cqw;
    border: 1px solid #e6b39535;
    border-radius: 3cqw;
  }
  .face:after {
    inset: 0;
    z-index: -1;
    background: linear-gradient(
      112deg,
      transparent 23%,
      #e7844730 38%,
      #ffb77780 41%,
      #b49af649 46%,
      #63f4fc44 49%,
      transparent 58%
    );
    background-size: 230% 100%;
    background-position: var(--mx, 48%) center;
    mix-blend-mode: screen;
    opacity: 0.32;
  }
  .seal {
    width: 100%;
    height: 100%;
    position: absolute;
    inset: 0;
    z-index: -2;
    pointer-events: none;
    filter: saturate(0.93) brightness(0.95) hue-rotate(var(--hue, 0deg));
  }
  .back .seal {
    transform: rotate(180deg);
    opacity: 0.2;
  }
  .monogram {
    width: 12.5cqw;
    color: #e7a778;
    filter: drop-shadow(0 1px 1px #0005);
  }
  .face .label {
    color: #e7a778;
    font-size: 2.35cqw;
    font-weight: bold;
    letter-spacing: 0.13em;
  }
  .face strong {
    font: 550 6.6cqw/1.14 system-ui;
    letter-spacing: -0.055em;
  }
  .front {
    flex-direction: column;
    justify-content: space-between;
  }
  .role {
    display: block;
    color: #cfbfb8;
    font-size: 3.05cqw;
    margin-top: 1.5cqw;
    letter-spacing: -0.025em;
  }
  .front .row {
    justify-content: space-between;
  }
  .back {
    padding: 5.4cqw;
    transform: rotateY(180deg);
    align-items: center;
    justify-content: space-between;
  }
  .back img {
    display: block;
    width: 45cqw;
    height: 45cqw;
    border-radius: 1.5cqw;
    image-rendering: pixelated;
    position: relative;
  }
  .back .identity {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 39cqw;
    height: 44cqw;
    position: relative;
  }
  .identity strong {
    font-size: 5.15cqw;
    letter-spacing: -0.04em;
    line-height: 0.95;
  }
  .identity .role {
    font-size: 2.55cqw;
  }
  .identity .label {
    letter-spacing: 0.06em;
    font-size: 2.35cqw;
    line-height: 1.35;
  }
  .identity .label:after {
    content: ' →';
  }
  .switch {
    position: relative;
    justify-content: center;
    margin: 24px 0 0;
    gap: 26px;
  }
  .switch button {
    color: #b0bdd1;
    font-size: 15px;
    padding: 8px 2px;
    border-bottom: 2px solid transparent;
  }
  .switch [aria-pressed='true'] {
    color: var(--accent);
    border-color: var(--accent);
  }
  .switch span {
    color: #738098;
  }
  dialog {
    color: #eef3ff;
    background: #0a101c;
    border: 1px solid #39465d;
    border-radius: 18px;
    padding: 18px;
    max-width: 94vw;
    max-height: 90dvh;
  }
  dialog::backdrop {
    background: #000b;
  }
  dialog .row {
    justify-content: space-between;
    margin-bottom: 14px;
  }
  dialog img {
    width: min(65dvh, 76vw);
    image-rendering: pixelated;
    display: block;
    border-radius: 10px;
  }
  dialog button,
  dialog a {
    color: var(--accent);
  }
  @media (max-width: 1050px) {
    grid-template-columns: 1fr;
    gap: 32px;
    max-width: 560px;
    margin: auto;
  }
  @media (max-width: 600px) {
    gap: 18px;
    h1 {
      margin: 10px 0;
    }
    p {
      margin: 10px 0;
    }
    .actions {
      margin-top: 14px;
    }
    .secondary {
      margin-top: 14px;
      font-size: 13px;
    }
    .back img {
      min-width: 38cqw;
    }

    .switch {
      gap: 12px;
      margin-top: 12px;
    }
    .switch button {
      font-size: 13px;
    }
    .secondary {
      gap: 12px;
    }
    .actions > * {
      padding: 11px;
      font-size: 14px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .card {
      transition: none;
    }
  }
`;
