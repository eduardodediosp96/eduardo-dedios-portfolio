import styled from '@emotion/styled';
import { Drawer } from './GuidedChat.styles';
export const Schedule = styled(Drawer)`
  && {
    width: 1030px;
    height: min(568px, 94dvh);
    overflow: auto;
  }
  .planner {
    display: grid;
    grid-template-columns: 26% 1fr;
    min-height: 100%;
  }
  aside {
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 20px;
    padding: 32px 24px;
    border-right: var(--rule);
    background:
      linear-gradient(130deg, #38394066, transparent 60%),
      repeating-linear-gradient(110deg, #ffffff04 0 1px, transparent 1px 4px),
      #191b22;
  }
  aside strong {
    font-size: 21px;
    letter-spacing: -0.04em;
  }
  .monogram {
    margin-bottom: auto;
  }
  .seal {
    top: 41%;
  }
  .length {
    display: flex;
    background: #0f1118;
    border: var(--rule);
    padding: 4px;
    border-radius: 12px;
  }
  .length button {
    flex: 1;
    border-radius: 8px;
    font-size: 15px;
    min-height: 40px;
  }
  .main {
    min-width: 0;
    display: flex;
    flex-direction: column;
    --pad: 32px;
  }
  .columns {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 30%;
    gap: 28px;
    padding: 4px var(--pad) 16px;
    flex: 1;
  }
  .month,
  .times strong {
    display: flex;
    align-items: center;
    height: 48px;
    margin-bottom: 14px;
  }
  .month strong::first-letter {
    text-transform: uppercase;
  }
  .month strong {
    font-size: 23px;
    letter-spacing: -0.04em;
    margin-right: auto;
  }
  .month button {
    width: 40px;
    font-size: 26px;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 6px;
    text-align: center;
  }
  .grid small {
    font-size: 12px;
    text-transform: uppercase;
    padding-bottom: 8px;
  }
  .grid button,
  .list a {
    font-variant-numeric: tabular-nums;
    border-radius: 9px;
    min-height: 44px;
    background: #ffffff09;
    border: var(--rule);
  }
  .grid button:disabled {
    background: none;
    border-color: transparent;
    opacity: 0.38;
  }
  .grid button:enabled:hover,
  .list a:hover {
    border-color: var(--copper);
  }
  && button[aria-pressed='true'] {
    background: var(--copper);
    color: #16131a;
    font-weight: 600;
  }
  .zone {
    margin-top: 18px;
  }
  .times {
    border-left: var(--rule);
    padding-left: 24px;
  }
  .list {
    display: grid;
    gap: 8px;
    max-height: 310px;
    padding-right: 6px;
    scrollbar-width: thin;
    scrollbar-color: #aa8269 transparent;
    &::-webkit-scrollbar {
      display: block;
      width: 5px;
    }
    &::-webkit-scrollbar-thumb {
      background: #aa8269;
      border-radius: 4px;
    }
    a:focus-visible {
      outline-offset: -3px;
    }
    overflow: auto;
    overscroll-behavior: contain;
  }
  .list a {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 16px;
    font-size: 15px;
  }
  .list span,
  footer a,
  .times button {
    color: var(--copper);
  }
  footer {
    border-top: var(--rule);
    font-size: 13px;
  }
  @media (max-width: 940px) {
    && {
      width: 730px;
      height: min(730px, 95dvh);
    }
    .planner {
      display: block;
    }
    aside {
      display: grid;
      grid-template-columns: 44px 1fr 180px;
      align-items: center;
      padding: 20px 24px;
    }
    .monogram {
      margin: 0;
      width: 44px;
    }
    .seal {
      display: none;
    }
    .main {
      --pad: 22px;
    }
    .columns {
      gap: 14px;
    }
    .times {
      padding-left: 12px;
    }
  }
  @media (max-width: 660px) {
    && {
      height: 96dvh;
      width: 100%;
      margin: auto 0 0;
      max-height: 96dvh;
      max-width: 100vw;
      border-radius: 20px 20px 0 0;
    }
    aside {
      grid-template-columns: 1fr 145px;
      padding: 16px;
      gap: 8px;
    }
    aside strong {
      font-size: 16px;
    }
    .monogram {
      display: none;
    }
    .length button {
      font-size: 13px;
    }
    .main {
      --pad: 16px;
    }
    .columns {
      display: block;
    }
    .top {
      padding-block: 4px;
    }
    .month strong {
      font-size: 20px;
    }
    .month,
    .times strong {
      margin-bottom: 4px;
      height: 40px;
    }
    .grid {
      gap: 3px;
    }
    .grid button {
      min-height: 38px;
      font-size: 15px;
    }
    .times {
      border: 0;
      border-top: var(--rule);
      padding: 8px 0 0;
      margin-top: 12px;
    }
    .list {
      grid-template-columns: repeat(3, 1fr);
      max-height: 200px;
      gap: 5px;
    }
    .list a {
      font-size: 13px;
      justify-content: center;
      padding: 0 2px;
    }
    .list span {
      display: none;
    }
    .zone {
      margin-top: 10px;
    }
    footer {
      padding-block: 12px;
    }
  }
`;
