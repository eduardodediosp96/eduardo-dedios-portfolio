// @Types
import { PaletteType } from './Theme.types';

import BackgroundDark from '@images/background-dark.jpg';
import BackgroundDarkMobile from '@images/background-dark-mobile.jpg';
import BackgroundLight from '@images/background-light.jpg';
import BackgroundLightMobile from '@images/background-light-mobile.jpg';

export const accentColors = ['rgb(14, 31, 61)', '#5096e8', '#5096e8'];

export const palette: Record<'light' | 'dark', PaletteType> = {
  dark: {
    accent: '#fff',
    accents: [
      '#f4d337', // Amarillo dorado brillante
      '#ff8531', // Azul royal profundo
      '#ffa600', // Amarillo ámbar
      '#ffd380', // Azul eléctrico profundo
    ],
    background: `url(${BackgroundDark})`,
    backgroundMobile: `url(${BackgroundDarkMobile})`,
    backgroundColor: '#070c16',
    disabled: '#b5b3b3',
    primary: '#fff',
    secondary: '#F1F5F9',
    secondaryBackground: '#1E1E1E',
  },
  light: {
    accent: '#000000', // Negro puro para máximo contraste
    accents: [
      '#2B6CB0', // Azul royal (combina con #7EB7E2)
      '#1A5F7A', // Azul petróleo (combina con #20528F)
      '#C2410C', // Naranja quemado vibrante
      '#3D5A3D', // Verde bosque
    ],
    background: `url(${BackgroundLight})`,
    backgroundMobile: `url(${BackgroundLightMobile})`,
    backgroundColor: '#ffffff',
    disabled: '#1E293B', // Gris muy oscuro incluso para elementos deshabilitados
    primary: '#000000', // Negro puro para garantizar legibilidad
    secondary: '#000000', // También negro para máxima visibilidad
    secondaryBackground: '#FFFFFF', // Blanco puro para contraste extremo
  },
};
