/** @type {import('tailwindcss').Config} */

const BASE_SPACING = 8;

function createSpacing(factor) {
  return `${BASE_SPACING * factor}px`;
}

const extendedTheme = {
  colors: {
    primary: '#EF9B1B',
    primaryLight: '#FFB74D',
    primaryDark: '#D68200',
    secondary: '#122540',
    secondaryLight: '#2A4365',
    secondaryDark: '#0A1827',
    accent: '#FFBD59',
    background: '#F9F9F9',
    surface: '#FFFFFF',
    surfaceVariant: '#F0F0F0',
    textPrimary: '#122540',
    textSecondary: '#6E7582',
    textDisabled: '#A0A0A0',
    border: '#E0E0E0',
    divider: '#EEEEEE',
    success: '#4CAF50',
    successLight: '#E8F5E9',
    error: '#F44336',
    errorLight: '#FFEBEE',
    warning: '#FFC107',
    warningLight: '#FFF8E1',
    info: '#2196F3',
    infoLight: '#E3F2FD',
    overlay: 'rgba(0, 0, 0, 0.5)',
    shadow: 'rgba(0, 0, 0, 0.1)',
  },
  spacing: {
    xs: createSpacing(0.5), // 4px
    sm: createSpacing(1), // 8px
    md: createSpacing(2), // 16px
    lg: createSpacing(3), // 24px
    xl: createSpacing(4), // 32px
    xxl: createSpacing(6), // 48px
  },
  borderRadius: {
    none: '0px',
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    full: '999px',
  },
  fontFamily: {
    sans: ['Roboto', 'sans-serif'],
    medium: ['Roboto', 'sans-serif'],
    semiBold: ['Roboto', 'sans-serif'],
    bold: ['Roboto', 'sans-serif'],
  },
  fontSize: {
    xs: ['12px', { lineHeight: '1.2' }],
    sm: ['14px', { lineHeight: '1.5' }],
    md: ['16px', { lineHeight: '1.5' }],
    lg: ['18px', { lineHeight: '1.5' }],
    xl: ['24px', { lineHeight: '1.5' }],
    xxl: ['32px', { lineHeight: '1.2' }],
    display: ['40px', { lineHeight: '1.2' }],
  },
  boxShadow: {
    xs: '0 1px 1px rgba(0,0,0,0.13)',
    sm: '0 2px 2px rgba(0,0,0,0.16)',
    md: '0 4px 4px rgba(0,0,0,0.22)',
    lg: '0 8px 8px rgba(0,0,0,0.34)',
    xl: '0 16px 16px rgba(0,0,0,0.58)',
  },
};

module.exports = {
  content: ['./src/**/*.{js,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      ...extendedTheme
    },
  },
  plugins: [],
};
