import { keyframes } from '@emotion/react';
import styled from '@emotion/styled';
import { NavLink } from 'react-router-dom';

// @Theme
import { Breakpoint } from '@theme/Theme.types';

const NIGHT = '#070c16';
const PANEL = '#0a101e';
const GOLD = 'var(--accent, #ffa600)';
const SAND = 'var(--accent)';
const INK = '#eef2fb';
const MUTED = '#95a0ba';
const LINE = 'rgba(255, 255, 255, 0.08)';

/* Same reveal gesture as the hero (Home.styles → riseIn): the whole screen
   settles in as one system. */
const riseIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: none;
  }
`;

export const SidebarContainer = styled.aside`
  flex: none;
  width: 260px;
  height: 100%;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  padding: ${({ theme }) => `${theme.spacing(3.5)} ${theme.spacing(2.75)}`};
  border-right: 1px solid ${LINE};
  background: linear-gradient(180deg, ${PANEL}, ${NIGHT});
  color: ${INK};

  @media (prefers-reduced-motion: no-preference) {
    animation: ${riseIn} 0.5s ease-out both;
  }

  ${(props) => props.theme.breakpoints.down(Breakpoint.tablet)} {
    width: 100%;
    height: auto;
    overflow: visible;
    position: relative;
    z-index: 5;
    flex-wrap: wrap;

    flex-direction: row;
    align-items: center;
    gap: ${({ theme }) => theme.spacing(2)};
    padding: ${({ theme }) => `${theme.spacing(1.5)} ${theme.spacing(2)}`};
    border-right: none;
    border-bottom: 1px solid ${LINE};
  }
`;

export const Brand = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing(1.5)};

  ${(props) => props.theme.breakpoints.down(Breakpoint.tablet)} {
    align-items: center;
  }
`;

/* Twin of the hero's primary CTA (Home.styles → CtaPrimary): solid gold,
   night ink, radius 12 — plus a faint halo tying it to the grid's glow. */
export const Monogram = styled.div`
  flex: none;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: ${GOLD};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 16px;
  letter-spacing: 0.02em;
  color: ${NIGHT};
  box-shadow: 0 0 18px color-mix(in srgb, var(--accent) 30%, transparent);
`;

export const BrandText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-top: 2px;
`;

export const BrandName = styled.div`
  font-size: 16px;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.01em;

  ${(props) => props.theme.breakpoints.down(Breakpoint.tablet)} {
    display: none;
  }
`;

export const BrandRole = styled.div`
  font-size: 11px;
  color: ${MUTED};

  ${(props) => props.theme.breakpoints.down(Breakpoint.tablet)} {
    display: none;
  }
`;

export const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${LINE};
  margin: ${({ theme }) => `${theme.spacing(3)} 0 ${theme.spacing(2.5)}`};

  ${(props) => props.theme.breakpoints.down(Breakpoint.tablet)} {
    display: none;
  }
`;

/* Speaks the hero's language: the gold "// comment" kicker, scaled for the rail. */
export const SectionLabel = styled.div`
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.22em;
  color: ${GOLD};
  padding-left: ${({ theme }) => theme.spacing(1.5)};
  margin-bottom: ${({ theme }) => theme.spacing(1.25)};

  &::before {
    content: '// ';
    opacity: 0.5;
  }

  ${(props) => props.theme.breakpoints.down(Breakpoint.tablet)} {
    display: none;
  }
`;

export const Nav = styled.nav`
  margin-bottom: 18px;
  .chapter {
    display: flex;
    align-items: center;
    gap: 12px;
    color: #acb7ce;
    padding: 10px 12px;
    border-left: 2px solid transparent;
    font-size: 15px;
    text-decoration: none;
  }
  .chapter:hover,
  .chapter[aria-current='step'] {
    color: var(--accent);
  }
  .chapter[aria-current='step'] {
    border-color: var(--accent);
    background: linear-gradient(
      90deg,
      color-mix(in srgb, var(--accent) 10%, transparent),
      transparent
    );
  }
  .chapter:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: -2px;
  }
  .chapter + a:not(.chapter) {
    margin-top: 10px;
    border-top: 1px solid #ffffff1c;
  }

  display: flex;
  flex-direction: column;
  gap: 2px;

  ${(props) => props.theme.breakpoints.down(Breakpoint.tablet)} {
    flex-direction: row;
    order: 2;
    overflow-x: auto;
    white-space: nowrap;
    margin-bottom: 0;
    scrollbar-width: none;
    .chapter {
      font-size: 14px;
      padding: 9px;
    }
    .chapter + a:not(.chapter) {
      margin-top: 0;
      border-top: none;
    }
    width: 100%;
    justify-content: space-between;
    margin-left: auto;
    gap: ${({ theme }) => theme.spacing(0.5)};
  }
`;

export const NavItem = styled(NavLink)`
  all: unset;
  box-sizing: border-box;
  position: relative;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1.5)};
  padding: 10px 12px;
  border-radius: 9px;
  font-size: 14px;
  color: ${MUTED};
  transition:
    color 0.2s,
    background 0.2s;

  &::before {
    content: '';
    position: absolute;
    left: 2px;
    top: 50%;
    transform: translateY(-50%);
    width: 2px;
    height: 0;
    border-radius: 2px;
    background: ${GOLD};
    transition: height 0.2s ease;
  }

  &:hover {
    color: ${INK};
    background: rgba(255, 255, 255, 0.04);
  }

  &.active {
    color: ${GOLD};
    background: color-mix(in srgb, var(--accent) 10%, transparent);
  }

  &.active::before {
    height: 56%;
    /* Echoes the hero grid's luminous gold nodes. */
    box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 70%, transparent);
  }

  &:focus-visible {
    outline: 2px solid ${GOLD};
    outline-offset: 2px;
  }

  ${(props) => props.theme.breakpoints.down(Breakpoint.tablet)} {
    padding: 10px 6px;
    font-size: 13px;

    &::before {
      display: none;
    }
  }
`;

export const NavIndex = styled.span`
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  opacity: 0.55;

  ${(props) => props.theme.breakpoints.down(Breakpoint.tablet)} {
    display: none;
  }
`;

export const NavCount = styled.span`
  margin-left: auto;
  font-size: 10px;
  color: ${SAND};
  border: 1px solid rgba(255, 211, 128, 0.3);
  border-radius: 20px;
  padding: 1px 7px;

  ${(props) => props.theme.breakpoints.down(Breakpoint.tablet)} {
    display: none;
  }
`;

export const Foot = styled.div`
  margin-top: auto;

  ${(props) => props.theme.breakpoints.down(Breakpoint.tablet)} {
    margin-top: 0;
    margin-left: auto;
    gap: 10px;
    flex: 1;
    min-width: 0;
    justify-content: flex-end;
    display: flex;
    align-items: center;
  }
`;

export const Socials = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1.25)};
  padding-left: ${({ theme }) => theme.spacing(1.5)};
  margin-bottom: ${({ theme }) => theme.spacing(2.5)};

  ${(props) => props.theme.breakpoints.down(Breakpoint.tablet)} {
    display: none;
  }
`;

export const SocialLink = styled.a`
  all: unset;
  box-sizing: border-box;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(0.75)};
  width: fit-content;
  font-size: 13px;
  color: ${MUTED};
  transition: color 0.2s;

  .mark {
    font-size: 11px;
    opacity: 0.45;
    transition:
      opacity 0.2s,
      transform 0.2s;
  }

  &:hover {
    color: ${GOLD};
  }

  &:hover .mark {
    opacity: 1;
    transform: translate(2px, -2px);
  }

  &:focus-visible {
    outline: 2px solid ${GOLD};
    outline-offset: 3px;
    border-radius: 4px;
  }
`;

/* Aligns the design system's Toggle with the nav items above it, and lets it
   sit flush on the collapsed tablet rail. */
export const ToggleRow = styled.div`
  padding-left: ${({ theme }) => theme.spacing(1.5)};

  ${(props) => props.theme.breakpoints.down(Breakpoint.tablet)} {
    padding-left: 0;
  }
`;

export const LocaleBox = styled.div`
  position: relative;
  margin: 0 0 16px 12px;
  min-width: 0;
  .location {
    font-size: 13px;
    line-height: 1.45;
    color: ${MUTED};
    margin-bottom: 6px;
  }
  strong {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: ${GOLD};
    vertical-align: middle;
  }
  img {
    flex: none;
    border-radius: 2px;
    box-shadow: 0 0 0 1px #ffffff1c;
  }
  button {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    border: 0;
    border-radius: 8px;
    color: ${INK};
    background: none;
    font: inherit;
    font-size: 14px;
    text-align: left;
    cursor: pointer;
    padding: 11px 9px;
  }
  button:focus-visible {
    outline: 2px solid ${GOLD};
    outline-offset: -2px;
  }
  .trigger {
    border: 1px solid ${LINE};
    background: var(--night);
    padding: 9px;
  }
  .trigger[aria-expanded='true'],
  .trigger:hover {
    border-color: ${GOLD};
  }
  i {
    font-style: normal;
    color: ${GOLD};
  }
  i:last-child {
    margin-left: auto;
  }
  ${(props) => props.theme.breakpoints.down(Breakpoint.tablet)} {
    margin: 0;
    width: 215px;
    .location {
      font-size: 12px;
      margin-bottom: 3px;
    }
    .trigger {
      padding: 6px;
      font-size: 13px;
    }
  }
`;
export const Options = styled.div`
  position: absolute;
  z-index: 9;
  left: -26px;
  bottom: calc(100% + 8px);
  width: calc(100% + 40px);
  max-height: 55dvh;
  overflow: auto;
  padding: 5px;
  background: var(--night);
  border: 1px solid ${LINE};
  border-radius: 12px;
  box-shadow: 0 12px 36px #0009;
  && button {
    font-size: 13px;
  }
  button[aria-pressed='true'],
  button:hover {
    color: ${GOLD};
    background: color-mix(in srgb, var(--accent) 12%, transparent);
  }
  button:last-child {
    border-top: 1px solid ${LINE};
    margin-top: 4px;
  }
  ${(props) => props.theme.breakpoints.down(Breakpoint.tablet)} {
    left: auto;
    right: 0;
    top: calc(100% + 6px);
    bottom: auto;
    width: min(238px, 75vw);
  }
`;
