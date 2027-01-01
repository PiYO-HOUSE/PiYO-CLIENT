import type { ReactNode } from 'react'

import { cn } from '@shared/utils/cn'

interface CtaAreaProps {
  children: ReactNode
  className?: string
}

export const CtaArea = ({ children, className }: CtaAreaProps) => {
  return (
    <div
      data-cta-area=""
      className={cn(
        'fixed inset-x-0 bottom-0 z-30 flex h-cta-area items-start gap-2 bg-background-default px-5 pt-3',
        '[&>button]:flex-1',
        className,
      )}
    >
      {children}
    </div>
  )
}
