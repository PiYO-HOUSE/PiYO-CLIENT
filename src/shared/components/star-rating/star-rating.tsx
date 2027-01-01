import { useId } from 'react'

import starOff from '@shared/components/star-rating/star-off.svg'
import starOn from '@shared/components/star-rating/star-on.svg'
import { cn } from '@shared/utils/cn'

const SCORES = [1, 2, 3, 4, 5]

interface StarRatingProps {
  label: string
  // 아직 선택하지 않았으면 0
  value: number
  onChange: (value: number) => void
  className?: string
}

export const StarRating = ({ label, value, onChange, className }: StarRatingProps) => {
  const name = useId()

  return (
    <div role="radiogroup" aria-label={label} className={cn('flex w-fit gap-2', className)}>
      {SCORES.map((score) => (
        <label
          key={score}
          className="relative cursor-pointer rounded-xs has-focus-visible:outline-2 has-focus-visible:outline-gray-900"
        >
          <input
            type="radio"
            className="sr-only"
            name={name}
            aria-label={`${score}점`}
            checked={score === value}
            onChange={() => onChange(score)}
          />
          <img src={score <= value ? starOn : starOff} alt="" className="size-[47px]" />
        </label>
      ))}
    </div>
  )
}
