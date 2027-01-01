import type { ComponentProps } from 'react'

import { cn } from '@shared/utils/cn'

interface CtaButtonProps extends ComponentProps<'button'> {
  variant?: 'primary' | 'neutral'
}

export const CtaButton = ({
  variant = 'primary',
  type = 'button',
  disabled,
  className,
  children,
  ...props
}: CtaButtonProps) => {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled}
      className={cn(
        'group relative flex h-[46px] min-w-0 items-center justify-center overflow-hidden rounded-md px-5 text-body-16-m',
        'cursor-pointer disabled:cursor-not-allowed',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900',
        variant === 'primary'
          ? 'bg-action-brand-pink text-text-on-fill'
          : 'bg-action-neutral-weak text-text-secondary',
        className,
      )}
    >
      {children}

      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0',
          disabled
            ? 'bg-component-disabled'
            : 'group-hover:bg-component-hover group-active:bg-component-pressed',
        )}
      />
    </button>
  )
}
