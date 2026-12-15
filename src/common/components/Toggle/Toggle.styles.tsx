import styled from '@emotion/styled';

// @Theme
import { Breakpoint } from '@theme/Theme.types';

const GOLD = 'var(--accent, #ffa600)';
const INK = '#eef2fb';
const MUTED = '#95a0ba';
const SURFACE = '#0e1526';
const GOLD_HAIRLINE = 'color-mix(in srgb, var(--accent) 35%, transparent)';
const GOLD_TINT = 'color-mix(in srgb, var(--accent) 10%, transparent)';

/* The design system's pill switch: a gold-hairline track whose knob lights up
   like a grid node when active. The <input> is visually hidden but real, so the
   control stays keyboard- and screen-reader-accessible. */
export const ToggleRoot = styled.label`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1.25)};
  cursor: pointer;
  font-size: 12px;
  color: ${MUTED};
  transition: color 0.2s;

  &:hover {
    color: ${INK};
  }

  input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    margin: 0;
  }

  .track {
    position: relative;
    flex: none;
    width: 34px;
    height: 20px;
    border-radius: 20px;
    background: ${SURFACE};
    border: 1px solid ${GOLD_HAIRLINE};
    transition:
      background 0.2s ease,
      border-color 0.2s ease;
  }

  .knob {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: ${MUTED};
    transition:
      left 0.2s ease,
      background 0.2s ease,
      box-shadow 0.2s ease;
  }

  input:checked ~ .track {
    background: ${GOLD_TINT};
    border-color: ${GOLD};
  }

  input:checked ~ .track .knob {
    left: 16px;
    background: ${GOLD};
    box-shadow: 0 0 10px color-mix(in srgb, var(--accent) 70%, transparent);
  }

  input:focus-visible ~ .track {
    outline: 2px solid ${GOLD};
    outline-offset: 2px;
  }

  .label {
    ${(props) => props.theme.breakpoints.down(Breakpoint.tablet)} {
      display: none;
    }
  }
`;
