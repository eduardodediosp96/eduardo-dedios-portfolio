import { keyframes } from '@emotion/react';
import styled from '@emotion/styled';

const riseIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: none;
  }
`;

// Editorial index, in the Home chapters' grammar: the project names set huge
// are the design. One bold move — hovering a name drives a single preview
// stage and dims the rest of the list. Everything else stays quiet: hairline
// rules, one accent (the live --accent), mono meta.
const INK = '#eef2fb';
const BODY = '#c4cfdf';
const MUTED = '#8f9ab3';
const LINE = '#ffffff1a';

// The sidebar takes ~350px, so index + stage side by side needs this much.
const STAGE = '@media (min-width: 1180px)';
const STACKED = '@media (max-width: 1179.98px)';
const POINTER = '@media (hover: hover) and (min-width: 1180px)';

export const Showcase = styled.div`
  width: 100%;
  max-width: 1320px;
  margin: 0 auto;
  color: ${INK};

  ${STAGE} {
    display: grid;
    grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.8fr);
    column-gap: clamp(40px, 5vw, 88px);
    align-items: start;
  }
`;

export const Header = styled.header`
  grid-column: 1 / -1;
  margin: 8px 0 clamp(40px, 6vh, 72px);
`;

export const Eyebrow = styled.small`
  display: block;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.17em;
  color: var(--accent);
`;

export const Title = styled.h1`
  margin: 20px 0 24px;
  font-size: clamp(36px, 3.6vw, 60px);
  line-height: 0.95;
  font-weight: 700;
  letter-spacing: -0.055em;
  color: ${INK};

  em {
    font-style: normal;
    color: var(--accent);
  }
`;

export const Lead = styled.p`
  margin: 0;
  max-width: 52ch;
  font-size: clamp(15px, 1.2vw, 18px);
  line-height: 1.6;
  color: ${BODY};
`;

export const Index = styled.nav`
  border-top: 1px solid ${LINE};

  /* The bold move: whatever the pointer is on stays lit, the rest recede. */
  ${POINTER} {
    &:hover > a:not([data-active='true']) .row-name,
    &:focus-within > a:not([data-active='true']) .row-name {
      color: #6f7a93;
    }
  }
`;

export const RowNumber = styled.span`
  align-self: start;
  padding-top: 0.9em;
  font-size: 13px;
  color: ${MUTED};
  transition: color 0.3s ease;
`;

export const RowText = styled.span`
  min-width: 0;
`;

export const RowName = styled.span`
  display: block;
  font-size: clamp(38px, 5.4vw, 92px);
  line-height: 0.95;
  font-weight: 700;
  letter-spacing: -0.055em;
  white-space: nowrap;
  color: ${INK};
  transition:
    color 0.3s ease,
    transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);

  small {
    display: block;
    margin-top: 8px;
    font-size: 14px;
    font-weight: 400;
    letter-spacing: 0.01em;
    color: ${BODY};
  }
`;

export const RowMeta = styled.span`
  display: block;
  max-width: 62ch;
  line-height: 1.7;

  .tech {
    white-space: nowrap;
  }
  margin-top: 12px;
  font-size: 12px;
  color: ${MUTED};
  transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
`;

export const RowKind = styled.span`
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: 11px;
  color: ${BODY};
  margin-right: 14px;
`;

export const RowArrow = styled.span`
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  font-size: 18px;
  color: ${MUTED};
  transition:
    opacity 0.3s ease,
    color 0.3s ease,
    transform 0.35s ease;
`;

export const RowShot = styled.img<{ position: string }>`
  display: none;

  ${STACKED} {
    display: block;
    grid-column: 1 / -1;
    grid-row: 1;
    width: 100%;
    aspect-ratio: 21 / 9;
    margin-bottom: 18px;
    border-radius: 12px;
    border: 1px solid ${LINE};
    object-fit: cover;
    object-position: center top;
    background: #0e1629;
  }
`;

export const Row = styled.a`
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 16px;
  padding: clamp(22px, 3.2vh, 34px) 0;
  border-bottom: 1px solid ${LINE};
  text-decoration: none;
  color: inherit;
  transition: opacity 0.35s ease;

  @media (prefers-reduced-motion: no-preference) {
    animation: ${riseIn} 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) backwards;
    ${Array.from(
      { length: 8 },
      (_, i) => `&:nth-of-type(${i + 1}) { animation-delay: ${0.06 + i * 0.05}s; }`,
    ).join('\n')}
  }

  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 4px;
    border-radius: 4px;
  }

  /* Lit row: on desktop it is the one feeding the stage (the first by default),
     elsewhere simply the one under the finger or the keyboard. */
  ${STAGE} {
    &[data-active='true'] .row-name, &[data-active='true'] .row-meta {
      transform: translateX(14px);
    }
  }
  ${STAGE} {
    &[data-active='true'] .row-name {
      color: var(--accent);
    }
    .row-arrow {
      opacity: 0;
      transform: translateX(-8px);
    }
    &[data-active='true'] .row-arrow {
      opacity: 1;
      transform: none;
      color: var(--accent);
    }
  }
  ${STACKED} {
    grid-template-columns: 32px minmax(0, 1fr) auto;
    &:active .row-name {
      color: var(--accent);
    }
  }
`;

export const Preview = styled.aside`
  display: none;

  ${STAGE} {
    display: block;
    position: sticky;
    top: 24px;
  }
`;

export const PreviewFrame = styled.div`
  position: relative;
  aspect-ratio: 5 / 4;
  overflow: hidden;
  border-radius: 14px;
  border: 1px solid #ffffff24;
  /* The page's single glow: the stage is lit by the accent. */
  background:
    radial-gradient(
      110% 80% at 50% 100%,
      color-mix(in srgb, var(--accent) 22%, transparent),
      transparent 65%
    ),
    #0b1222;
  box-shadow: 0 40px 80px -40px #000;
`;

export const PreviewShot = styled.img<{ position: string }>`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* One crop for every capture: centred and nudged in, so browser and OS
     chrome at the edges falls outside the frame. */
  object-position: center;
  opacity: 0;
  transform: scale(1.16);
  transition:
    opacity 0.45s ease,
    transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);

  &[data-active='true'] {
    opacity: 1;
    transform: scale(1.12);
  }

  /* The 3D showcase render has empty night around the screens. */
  &[data-render='true'] {
    object-position: center;
    transform: scale(1.4);
  }
  &[data-render='true'][data-active='true'] {
    transform: scale(1.32);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const PreviewCaption = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin: 20px 0 14px;
  font-size: 13px;

  span {
    color: ${BODY};
  }

  b {
    font-weight: 400;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: ${MUTED};
  }
`;
