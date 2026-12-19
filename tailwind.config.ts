import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--color-paper)',
        'paper-alt': 'var(--color-paper-alt)',
        'paper-card': 'var(--color-paper-card)',
        'paper-tint': 'var(--color-paper-tint)',
        ink: 'var(--color-ink-primary)',
        'ink-soft': 'var(--color-ink-muted)',
        sage: 'var(--color-accent-soft)',
        'deep-sage': 'var(--color-accent)',
        rose: 'var(--color-accent-rose)',
        olive: 'var(--color-accent-olive)',
        brown: 'var(--color-accent-warm)',
        rule: 'var(--color-rule)',
        'rule-strong': 'var(--color-rule-strong)',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        serif: ['var(--font-serif)'],
        sans: ['var(--font-sans)'],
        hand: ['var(--font-hand)'],
      },
      maxWidth: {
        measure: '70ch',
      },
      boxShadow: {
        clipping: '0 4px 14px -4px var(--color-shadow), 0 1px 3px var(--color-shadow)',
        sheet: '0 10px 28px -12px var(--color-shadow), 0 1px 2px var(--color-shadow)',
      },
    },
  },
  plugins: [],
};

export default config;
