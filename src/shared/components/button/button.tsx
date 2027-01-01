import type { ComponentProps, ReactNode } from 'react'

import { cn } from '@shared/utils/cn'

interface ButtonProps extends ComponentProps<'button'> {
  variant?: 'primary' | 'neutral'
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

export const Button = ({
  variant = 'primary',
  type = 'button',
  disabled,
  className,
  children,
  leftIcon,
  rightIcon,
  ...props
}: ButtonProps) => {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled}
      className={cn(
        'group relative flex h-[46px] w-fit items-center justify-center gap-2 overflow-hidden rounded-md px-5 text-body-16-m',
        'cursor-pointer disabled:cursor-not-allowed',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900',
        variant === 'primary'
          ? 'bg-action-brand-pink text-text-on-fill'
          : 'bg-action-neutral-weak text-text-secondary',
        className,
      )}
    >
      {leftIcon && (
        <span aria-hidden="true" className="flex size-5 shrink-0 items-center justify-center">
          {leftIcon}
        </span>
      )}

      {children}

      {rightIcon && (
        <span aria-hidden="true" className="flex size-5 shrink-0 items-center justify-center">
          {rightIcon}
        </span>
      )}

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
