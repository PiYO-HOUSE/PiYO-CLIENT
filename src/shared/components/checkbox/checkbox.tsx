import type { ComponentProps } from 'react'

import CheckIcon from '@shared/assets/icons/check.svg?react'
import { cn } from '@shared/utils/cn'

type CheckboxProps = Omit<ComponentProps<'input'>, 'type'>

export const Checkbox = ({ className, ...props }: CheckboxProps) => {
  return (
    <span className={cn('relative flex size-6 shrink-0', className)}>
      <input
        type="checkbox"
        className={cn(
          'peer size-full cursor-pointer appearance-none rounded-xs border-[1.2px] border-border-primary bg-background-default',
          'checked:border-action-brand-pink checked:bg-action-brand-pink',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900',
        )}
        {...props}
      />
      <CheckIcon
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden size-full text-white peer-checked:block"
      />
    </span>
  )
}
