import { css, keyframes } from '@emotion/react';
import styled from '@emotion/styled';

export type StatusTone = 'info' | 'success' | 'warning' | 'danger';

/* Supporting semantic accents from the design system — kept subordinate to
   the brand gold; reached for only when a state is itself the message. */
const TONE: Record<StatusTone, string> = {
  info: '#5cc8ff',
  success: '#45c9a0',
  warning: '#ff7a3d',
  danger: '#ff5d6c',
};

const SURFACE = '#0e1526';
const LINE = 'rgba(255, 255, 255, 0.08)';

const ping = keyframes`
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.55; }
  70%, 100% { transform: translate(-50%, -50%) scale(2.6); opacity: 0; }
`;

export const Chip = styled.span<{ status: StatusTone; pulse: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1)};
  padding: ${({ theme }) => `${theme.spacing(0.75)} ${theme.spacing(1.5)}`};
  border-radius: 20px;
  background: ${SURFACE};
  border: 1px solid ${LINE};
  font-size: 12px;
  letter-spacing: 0.02em;
  line-height: 1;
  color: ${({ status }) => TONE[status]};

  .dot {
    position: relative;
    flex: none;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ status }) => TONE[status]};
    box-shadow: 0 0 8px ${({ status }) => TONE[status]};
  }

  ${({ status, pulse: shouldPulse }) =>
    shouldPulse &&
    css`
      @media (prefers-reduced-motion: no-preference) {
        .dot::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: ${TONE[status]};
          animation: ${ping} 2.4s ease-out infinite;
        }
      }
    `}
`;
