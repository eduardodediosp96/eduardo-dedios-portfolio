import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
const enter = keyframes`from{opacity:0;transform:translateY(10px)}`;
export const Drawer = styled.dialog`
  --copper: #ffc094;
  --muted: #afb6c2;
  --rule: 1px solid #ffffff20;
  --pad: clamp(24px, 4vw, 48px);
  margin: auto;
  padding: 0;
  width: 860px;
  max-width: 94vw;
  height: 552px;
  max-height: 94dvh;
  border: var(--rule);
  border-radius: 22px;
  background: #10141c;
  color: #f6f5f3;
  box-shadow: 0 28px 100px #0009;
  font:
    16px/1.5 system-ui,
    sans-serif;
  &::backdrop {
    background: #040710b5;
    backdrop-filter: blur(6px);
  }
  .shell {
    display: grid;
    height: 100%;
    grid-template-columns: 34% minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr) auto;
  }
  header {
    grid-row: 1/4;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    overflow: hidden;
    padding: 36px 28px;
    border-right: var(--rule);
    background:
      linear-gradient(127deg, #33343b66, transparent 50%),
      repeating-linear-gradient(110deg, #ffffff04 0 1px, transparent 1px 4px),
      #191b22;
  }
  .monogram {
    width: 54px;
    color: var(--copper);
  }
  .seal {
    position: absolute;
    width: 206%;
    left: 50%;
    top: 47%;
    transform: translate(-80.16%, -53.5%);
    pointer-events: none;
  }
  header strong {
    font-size: 22px;
    letter-spacing: -0.04em;
  }
  small {
    display: block;
    color: var(--muted);
    font:
      14px/1.6 AnonymousPro,
      monospace;
  }
  button,
  a,
  input,
  textarea {
    font: inherit;
    color: inherit;
  }
  button,
  a {
    border: 0;
    padding: 0;
    background: none;
    cursor: pointer;
    text-decoration: none;
  }
  button:disabled {
    opacity: 0.48;
    cursor: default;
  }
  button:enabled:hover,
  a:hover {
    color: var(--copper);
  }
  & :focus-visible {
    outline: 2px solid var(--copper);
    outline-offset: 3px;
  }
  .top,
  footer,
  .action,
  .choices button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .top {
    padding: 24px calc(var(--pad) - 12px) 12px var(--pad);
  }
  .meta,
  footer,
  .choices i {
    font:
      14px/1.4 AnonymousPro,
      monospace;
  }
  .meta {
    color: var(--copper);
    text-transform: uppercase;
    font-size: 12px;
    letter-spacing: 0.14em;
  }
  .close {
    font: 26px/1 system-ui;
    width: 44px;
    height: 44px;
    color: var(--muted);
    border-radius: 50%;
  }
  .close:hover {
    background: #ffffff0a;
  }
  .thread {
    padding: 12px var(--pad) 24px;
    overflow: auto;
    overscroll-behavior: contain;
    overflow-wrap: anywhere;
  }
  h2,
  #question {
    margin: 0 0 28px;
    font-size: clamp(30px, 3.3vw, 40px);
    font-weight: 550;
    line-height: 1.1;
    letter-spacing: -0.045em;
    text-wrap: balance;
  }
  #question {
    font-size: 28px;
    margin: 16px 0;
  }
  .choices {
    border-top: var(--rule);
  }
  .choices button {
    width: 100%;
    border-bottom: var(--rule);
    text-align: left;
    min-height: 64px;
    font-size: 17px;
    padding: 8px 0;
  }
  .choices span {
    flex: 1;
  }
  .choices i {
    color: var(--copper);
    font-size: 12px;
    min-width: 24px;
  }
  .choices svg {
    width: 20px;
    color: var(--muted);
  }
  .choices button:hover svg {
    color: var(--copper);
    transform: translateX(4px);
  }
  .answer {
    display: block;
    text-align: left;
    color: var(--copper);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    max-width: 100%;
  }
  .answer span {
    margin-left: 6px;
  }
  .answer + .answer {
    color: #eee;
    padding: 12px 16px;
    margin-top: 16px;
    border-left: 2px solid var(--copper);
    background: #ffffff06;
  }
  .bubble {
    display: block;
    margin: 20px 0 16px;
  }
  textarea,
  input {
    width: 100%;
    padding: 14px;
    background: #090d14;
    border: 1px solid #ffffff36;
    border-radius: 10px;
    margin-bottom: 12px;
    resize: vertical;
  }
  .primary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--copper);
    color: #171317;
    font-weight: 600;
    padding: 12px 20px;
    border-radius: 9px;
  }
  button.primary:enabled:hover,
  a.primary:hover {
    background: #ffdabf;
    color: #171317;
  }
  .edit {
    margin: 12px 0;
    color: var(--muted);
    display: block;
    min-height: 40px;
  }
  footer {
    margin: 0 var(--pad);
    padding: 20px 0;
    color: var(--muted);
    flex-wrap: wrap;
  }
  footer button {
    min-height: 40px;
  }
  a[href^='mailto']:not(.primary) {
    text-decoration: underline;
    text-underline-offset: 5px;
    text-decoration-color: #ffffff38;
  }
  @media (prefers-reduced-motion: no-preference) {
    &[open],
    .thread > section {
      animation: ${enter} 0.24s ease-out;
    }
    .choices svg,
    button,
    a {
      transition:
        transform 0.2s,
        color 0.2s,
        background-color 0.2s;
    }
  }
  @media (max-width: 740px) {
    & {
      width: 100%;
      max-width: 100%;
      height: min(680px, 100dvh);
      margin: auto 0 0;
      max-height: 100dvh;
      border: 0;
      border-radius: 22px 22px 0 0;
    }
    .shell {
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: auto auto minmax(0, 1fr) auto;
    }
    header {
      grid-row: auto;
      flex-direction: row;
      justify-content: start;
      align-items: center;
      gap: 16px;
      padding: 24px;
      border-bottom: var(--rule);
      border-right: 0;
    }
    header strong {
      font-size: 18px;
    }
    .monogram {
      width: 40px;
    }
    .seal {
      width: 306px;
      left: 94%;
      top: 50%;
      opacity: 0.8;
    }
    .top {
      padding-top: 12px;
    }
    .choices button {
      font-size: 16px;
    }
    footer {
      padding: 12px 0 max(12px, env(safe-area-inset-bottom));
      font-size: 13px;
    }
  }
  @media (max-width: 740px) and (prefers-reduced-motion: no-preference) {
    &[open] {
      animation-name: none;
    }
  }
  @media (max-height: 650px) {
    header {
      padding: 12px 20px;
    }
    .top,
    footer {
      padding-block: 4px;
    }
    .choices button {
      min-height: 48px;
    }
    .thread {
      padding-block: 6px 16px;
    }
    h2 {
      font-size: 26px;
      margin-bottom: 16px;
    }
  }
`;
