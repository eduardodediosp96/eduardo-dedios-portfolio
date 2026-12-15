import { css, keyframes } from '@emotion/react';
import styled from '@emotion/styled';

// @Theme
import { Breakpoint } from '@theme/Theme.types';

// Night-blue shell + the title's gold/amber accents, matching the 3D
// showcase and the Projects bento. The whole portfolio now lives on this
// full-bleed dark surface, so there is no mountain background and no
// max-width container any more.
const NIGHT = '#070c16';

export const PortfolioTitle = styled('span')`
  color: ${(props) => props.theme.palette.primary};
  font-size: 34px;
  font-weight: 700;
`;

export const AppShell = styled('div')<{ showSplash: boolean }>`
  visibility: ${({ showSplash }) => (showSplash ? 'hidden' : 'visible')};
  display: flex;
  height: 100vh;
  height: 100dvh;
  --accent: #ffa600;
  --night: #070c16;
  &[data-home='true'] main {
    padding: 0;
    overflow: hidden;
    min-height: 0;
  }
  &[data-shopify='true'] {
    --accent: #95bf47;
    --night: #041911;
    aside {
      background: linear-gradient(#09251b, var(--night));
    }
    select {
      background: var(--night);
    }
  }

  /* Leaving for a guided tour: the rail slides out first, then the surface
     recedes, so the hard route swap to /tour/<id> reads as the page turning
     over rather than snapping shut. ProjectItem flips this, then navigates
     once the rail has gone (and skips it under reduced motion). */
  &[data-leaving='true'] aside {
    animation: none;
    transform: translateX(-108%);
    opacity: 0;
    pointer-events: none;
    transition:
      transform 0.85s cubic-bezier(0.6, 0.02, 0.2, 1),
      opacity 0.6s ease;
  }
  &[data-leaving='true'] main {
    opacity: 0;
    transition: opacity 0.7s ease 0.15s;
  }

  width: 100vw;
  margin: 0;
  padding: 0;
  overflow: hidden;
  background: #05080f;

  ${(props) => props.theme.breakpoints.down(Breakpoint.tablet)} {
    flex-direction: column;
  }
`;

export const MainArea = styled('main')`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100%;
  overflow-y: auto;
  padding: ${({ theme }) => `${theme.spacing(4)} ${theme.spacing(5)}`};
  /* Live section accent — brand gold by default; Home swaps this to Shopify
     green while the Shopify chapter is in view (see Home.tsx). */

  /* Dark-tech restraint: a single luminous accent, used once, not gradient
     soup. Everything else stays quiet so the oversized type leads. It follows
     the accent, so the whole surface warms with the active chapter. */
  background:
    radial-gradient(
      1200px 680px at 82% -10%,
      color-mix(in srgb, var(--accent) 14%, transparent),
      transparent 62%
    ),
    ${NIGHT};
  transition: background 0.55s ease;

  ${(props) => props.theme.breakpoints.down(Breakpoint.laptopS)} {
    padding: ${({ theme }) => `${theme.spacing(3)} ${theme.spacing(3)}`};
  }

  ${(props) => props.theme.breakpoints.down(Breakpoint.tabletS)} {
    padding: ${({ theme }) => `${theme.spacing(2)} ${theme.spacing(2)}`};
  }
`;

const animateRect = keyframes`
0% {
  transform: scaleX(0);
}
100% {
  transform: scaleX(1);
}
`;

const fadeOutAnimation = keyframes`
  from {
    opacity: 1;
    display: flex;
  }
  to {
    opacity: 0;
    display: none;
  }
`;

export const SplashContainer = styled.div<{ showSplash: boolean }>`
  position: absolute;
  z-index: 100;
  opacity: ${(props) => (props.showSplash ? '1' : '0')};
  animation: ${(props) =>
    props.showSplash
      ? ''
      : css`
          ${fadeOutAnimation} 0.5s ease-in
        `};
  height: 100vh;
  height: 100dvh;
  --accent: #ffa600;
  --night: #070c16;
  &[data-home='true'] main {
    padding: 0;
    overflow: hidden;
    min-height: 0;
  }
  &[data-shopify='true'] {
    --accent: #95bf47;
    --night: #041911;
    aside {
      background: linear-gradient(#09251b, var(--night));
    }
    select {
      background: var(--night);
    }
  }
  width: 100vw;
  background-color: ${({ theme }) => theme.palette.backgroundColor};
  display: ${({ showSplash }) => (showSplash ? 'flex' : 'none')};
  justify-content: center;
  align-items: center;
  transition: all 0.5s cubic-bezier(0, 0.9, 0.18, 0.96);

  svg {
    height: 100px;
    width: 100px;
    fill: ${({ theme }) => theme.palette.primary};

    rect {
      transform: scaleX(0);
      animation: ${animateRect} 0.2s cubic-bezier(0, 0.9, 0.18, 0.96) forwards;
      :nth-of-type(1) {
        animation-delay: 0.1s;
      }
      :nth-of-type(2) {
        animation-delay: 0.2s;
      }
      :nth-of-type(3) {
        animation-delay: 0.3s;
      }
      :nth-of-type(4) {
        animation-delay: 0.4s;
      }
      :nth-of-type(5) {
        animation-delay: 0.5s;
      }
      :nth-of-type(6) {
        animation-delay: 0.6s;
      }
      :nth-of-type(7) {
        animation-delay: 0.7s;
      }
      :nth-of-type(8) {
        animation-delay: 0.8s;
      }
    }
  }
`;
