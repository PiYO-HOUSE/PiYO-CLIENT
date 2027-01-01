// Header 컴포넌트
import type { ReactNode } from 'react'

import ChevronLeftIcon from '@shared/assets/icons/chevron-left.svg?react'

interface HeaderProps {
  title: string
  onBackClick: () => void
  stepButton?: ReactNode
}

export const Header = ({ title, onBackClick, stepButton }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-background-default py-2 pr-5 pl-3 shadow-[0_4px_4px_var(--color-background-shadow-weak)]">
      <div className="flex min-w-0 items-center">
        <button
          type="button"
          aria-label="뒤로가기"
          onClick={onBackClick}
          className="flex size-11 shrink-0 cursor-pointer items-center justify-center"
        >
          <ChevronLeftIcon aria-hidden className="text-gray-800" />
        </button>
        <h1 className="truncate text-title-20-sb text-text-primary">{title}</h1>
      </div>
      {stepButton}
    </header>
  )
}
