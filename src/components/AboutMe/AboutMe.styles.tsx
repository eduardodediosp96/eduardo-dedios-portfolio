import { keyframes } from '@emotion/react';
import styled from '@emotion/styled';

// @Theme
import { Breakpoint } from '@theme/Theme.types';

const GOLD = '#ffa600';
const INK = '#eef2fb';
const CELL = '#0c1324';

const riseIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: none;
  }
`;

export const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${(props) => props.theme.spacing(2)};
  padding: ${({ theme }) => `${theme.spacing(1)} 0`};
  grid-template-areas:
    'photo1 card1'
    'photo1 photo2'
    'card2 photo2'
    'photo3 card3'
    'card4 card4';

  @media (prefers-reduced-motion: no-preference) {
    & > * {
      animation: ${riseIn} 0.5s ease-out backwards;
    }
    & > *:nth-of-type(1) {
      animation-delay: 0.08s;
    }
    & > *:nth-of-type(2) {
      animation-delay: 0.14s;
    }
    & > *:nth-of-type(3) {
      animation-delay: 0.2s;
    }
    & > *:nth-of-type(4) {
      animation-delay: 0.26s;
    }
    & > *:nth-of-type(5) {
      animation-delay: 0.32s;
    }
    & > *:nth-of-type(6) {
      animation-delay: 0.38s;
    }
    & > *:nth-of-type(7) {
      animation-delay: 0.44s;
    }
  }

  ${(props) => props.theme.breakpoints.down(Breakpoint.laptopS)} {
    grid-template-areas:
      'photo1 card1'
      'card2 photo2'
      'photo3 card3'
      'card4 card4';
  }

  ${(props) => props.theme.breakpoints.down(Breakpoint.tabletS)} {
    grid-template-columns: 1fr;
    gap: ${(props) => props.theme.spacing(1.5)};
    grid-template-areas:
      'photo1'
      'card1'
      'photo2'
      'card2'
      'photo3'
      'card3'
      'card4';
  }
`;

export const PhotoCell = styled.div<{ src: string; area: string }>`
  grid-area: ${({ area }) => area};
  min-height: 220px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background-image: ${({ src }) => `url(${src})`};
  background-position: center;
  background-size: cover;

  ${(props) => props.theme.breakpoints.down(Breakpoint.tabletS)} {
    min-height: 200px;
  }
`;

export const InfoCell = styled.div<{ area: string }>`
  grid-area: ${({ area }) => area};
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: ${CELL};
  padding: ${(props) => props.theme.spacing(2.75)};

  ${(props) => props.theme.breakpoints.down(Breakpoint.tabletS)} {
    padding: ${(props) => props.theme.spacing(2)};
  }
`;

export const CellIcon = styled.div`
  font-size: 22px;
  color: ${GOLD};
  margin-bottom: ${(props) => props.theme.spacing(1.5)};
`;

export const CellHeading = styled.h3`
  margin: 0 0 ${(props) => props.theme.spacing(1.25)};
  font-size: 18px;
  font-weight: 700;
  color: ${INK};
`;

export const CellText = styled.p`
  margin: 0;
  font-size: 13px;
  line-height: 1.7;
  color: #9aa6c0;
`;

export const CellList = styled.div`
  font-size: 13px;
  line-height: 1.9;
  color: #c7cee0;
`;
