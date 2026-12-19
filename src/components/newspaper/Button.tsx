import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
  children: ReactNode;
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:
    'border border-ink bg-ink text-paper hover:bg-ink-soft hover:border-ink-soft',
  secondary:
    'border border-rule-strong bg-paper-alt text-ink hover:bg-paper-tint',
  ghost:
    'border border-transparent bg-transparent text-ink hover:border-rule hover:bg-paper-alt/70',
};

const SIZE_CLASSES: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'min-h-[48px] md:min-h-0 px-3.5 py-2 md:px-3 md:py-1.5 text-xs',
  md: 'min-h-[48px] md:min-h-0 px-4 py-2.5 md:py-2 text-sm',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = 'secondary',
      size = 'md',
      type = 'button',
      className = '',
      children,
      ...rest
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        className={`focus-ink inline-flex items-center justify-center gap-2 rounded-sm font-sans font-semibold tracking-wide transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
        {...rest}
      >
        {children}
      </button>
    );
  },
);
