import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
const enter = keyframes`from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}`;
export const Stage = styled.div`
  position: relative;
  isolation: isolate;
  height: 100%;
  display: flex;
  flex-direction: column;
  color: #eff3fc;
  background:
    radial-gradient(
      ellipse at 84% 45%,
      color-mix(in srgb, var(--accent) 10%, transparent),
      transparent 55%
    ),
    var(--night);
  canvas,
  &:before {
    position: absolute;
    inset: 0;
    z-index: -2;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  &[data-chapter='contact'] > canvas {
    opacity: 0.45;
  }
  @media (prefers-reduced-motion: no-preference) {
    > canvas {
      transition: opacity 0.65s ease;
    }
  }
  &:before {
    content: '';
    z-index: -1;
    background:
      linear-gradient(
        90deg,
        var(--night),
        color-mix(in srgb, var(--night) 94%, transparent) 27%,
        color-mix(in srgb, var(--night) 68%, transparent) 57%,
        transparent 78%
      ),
      linear-gradient(0deg, var(--night), transparent 22%);
  }
  button,
  a {
    font: inherit;
    color: inherit;
    background: none;
    cursor: pointer;
    border: 0;
    text-decoration: none;
  }
  button:hover,
  a:hover,
  em,
  small {
    color: var(--accent);
  }
  :focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: -2px;
  }
  @media (max-width: 850px) {
    &:before {
      background: linear-gradient(
        180deg,
        color-mix(in srgb, var(--night) 44%, transparent),
        color-mix(in srgb, var(--night) 92%, transparent) 39%,
        var(--night)
      );
    }
  }
`;
export const Panel = styled.section`
  overflow: auto;
  flex: 1;
  display: flex;
  padding: 36px 5vw;
  scrollbar-width: thin;
  overscroll-behavior: contain;
  article[data-chapter='contact'] {
    width: 100%;
  }
  article {
    margin: auto 0;
    width: min(61%, 650px);
    overflow-wrap: anywhere;
  }
  @media (prefers-reduced-motion: no-preference) {
    article {
      animation: ${enter} 0.55s ease-out;
    }
  }
  small {
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.17em;
  }
  h1 {
    font-size: clamp(44px, 5.5vw, 105px);
    line-height: 0.99;
    letter-spacing: -0.045em;
    margin: 24px 0;
  }
  em {
    font-style: normal;
  }
  p {
    color: #c4cfdf;
    font-size: clamp(16px, 1.32vw, 21px);
    line-height: 1.55;
    margin: 16px 0;
    max-width: 54ch;
  }
  .products {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-top: 26px;
    max-width: 560px;
  }
  a.product {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 18px;
    border: 1px solid #ffffff24;
    border-radius: 14px;
    background: color-mix(in srgb, var(--accent) 6%, transparent);
    transition:
      border-color 0.2s ease,
      transform 0.2s ease,
      background 0.2s ease;
  }
  a.product:hover {
    border-color: color-mix(in srgb, var(--accent) 55%, transparent);
    background: color-mix(in srgb, var(--accent) 12%, transparent);
    transform: translateY(-3px);
  }
  .product .logo {
    align-self: flex-start;
    height: 34px;
    max-width: 82%;
    padding: 7px 10px;
    background: #fff;
    border-radius: 8px;
    object-fit: contain;
  }
  .product .desc {
    margin: 0;
    max-width: none;
    color: #c4cfdf;
    font-size: 14px;
    line-height: 1.45;
  }
  .product .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .product .tags span {
    font-size: 11px;
    letter-spacing: 0.02em;
    padding: 3px 9px;
    border: 1px solid color-mix(in srgb, var(--accent) 32%, #ffffff1f);
    border-radius: 999px;
    color: #c6d0de;
  }
  .product .go {
    margin-top: auto;
    color: var(--accent);
    font-weight: bold;
    font-size: 13px;
    letter-spacing: 0.03em;
  }
  @media (max-width: 850px) {
    padding: 24px 6vw;
    article {
      width: 100%;
    }
    h1 {
      margin: 16px 0;
      font-size: clamp(36px, 10vw, 50px);
    }
    .products {
      grid-template-columns: 1fr;
      max-width: none;
    }
  }
`;
export const Marks = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--accent);
  letter-spacing: 0.12em;
  font-size: 13px;
  text-transform: uppercase;
  img {
    height: 36px;
    max-width: 50%;
    object-fit: contain;
  }
  .wordmark {
    background: white;
    border-radius: 6px;
    padding: 6px 10px;
  }
`;
export const Actions = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 28px;
  && > * {
    padding: 14px 19px;
    border: 1px solid #ffffff33;
    border-radius: 10px;
    font-size: 15px;
  }
  && > *:first-child {
    background: var(--accent);
    color: var(--night);
    font-weight: bold;
  }
`;
export const Controls = styled.footer`
  display: flex;
  align-items: center;
  margin: 0 5vw;
  padding: 24px 0;
  border-top: 1px solid #ffffff1c;
  gap: 16px;
  && button {
    border: 1px solid #ffffff38;
    border-radius: 50%;
    width: 44px;
    height: 44px;
    flex: none;
    font-size: 24px;
  }
  button:disabled {
    opacity: 0.25;
    cursor: default;
  }
  span {
    color: #c5ccda;
    font-size: 14px;
  }
  progress {
    flex: 1;
    min-width: 12px;
    height: 2px;
    border: 0;
    appearance: none;
    accent-color: var(--accent);
  }
  progress::-webkit-progress-bar {
    background: #ffffff1c;
  }
  progress::-webkit-progress-value {
    background: var(--accent);
    transition: width 0.5s;
  }
  @media (max-width: 850px) {
    padding: 12px 0;
    gap: 8px;
  }
`;
