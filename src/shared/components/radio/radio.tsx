import type { ComponentProps } from 'react'

import { cn } from '@shared/utils/cn'

type RadioProps = Omit<ComponentProps<'input'>, 'type'>

export const Radio = ({ className, ...props }: RadioProps) => {
  return (
    <input
      type="radio"
      className={cn(
        'size-6 shrink-0 cursor-pointer appearance-none rounded-full border-[1.5px] border-border-primary bg-background-default',
        'checked:border-2 checked:border-action-brand-pink checked:bg-action-brand-pink checked:inset-shadow-[0_0_0_2px_var(--color-white)]',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900',
        className,
      )}
      {...props}
    />
  )
}
