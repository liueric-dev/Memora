import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Surfaces
        'bg': '#FAF9F7',
        'surface': '#FFFFFF',
        'surface-alt': '#F4F3F0',
        'border': '#E8E6E1',
        // Text
        'text-primary': '#1C1B19',
        'text-secondary': '#6B6760',
        'text-tertiary': '#9E9A94',
        // Accent
        'accent': '#5B5BD6',
        'accent-hover': '#4747C2',
        'accent-subtle': '#EDEDFB',
        // Semantic
        'success': '#3E9B4F',
        'success-subtle': '#EBF7EC',
        'destructive': '#D14444',
        'destructive-subtle': '#FBEAEA',
        'warning-subtle': '#FEF3E2',
        // Status colors
        'status-new': '#5B5BD6',
        'status-due': '#D97706',
        'status-learning': '#7C3AED',
        'status-reviewed': '#3E9B4F',
        'status-archived': '#9E9A94',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      fontSize: {
        'xs': '11px',
        'sm': '13px',
        'base': '14px',
        'md': '15px',
        'lg': '18px',
        'xl': '22px',
        '2xl': '28px',
      },
      fontWeight: {
        regular: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      lineHeight: {
        tight: '1.3',
        normal: '1.5',
        loose: '1.7',
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '8': '32px',
        '10': '40px',
        '12': '48px',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '20px',
        full: '9999px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
        md: '0 2px 8px rgba(0, 0, 0, 0.07), 0 1px 2px rgba(0, 0, 0, 0.04)',
        lg: '0 4px 16px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.04)',
      },
      transitionDuration: {
        fast: '80ms',
        medium: '150ms',
        slow: '250ms',
      },
      maxWidth: {
        content: '720px',
      },
      minHeight: {
        'nav': '56px',
      },
    },
  },
  plugins: [],
};

export default config;
