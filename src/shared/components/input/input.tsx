import { useId, type ComponentProps, type ChangeEvent } from 'react'

import { cn } from '@shared/utils/cn'

interface InputProps extends Omit<ComponentProps<'input'>, 'value' | 'className'> {
  value: string
  errorMessage?: string
}

export const Input = ({ value, maxLength, errorMessage, onChange, ...props }: InputProps) => {
  const errorId = useId()
  const isError = Boolean(errorMessage)
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    // 한글은 조합 중에 maxLength를 넘길 수 있어서, 넘치는 입력은 무시 (지우는 건 허용)
    const nextLength = event.target.value.length
    if (maxLength !== undefined && nextLength > maxLength && nextLength > value.length) return

    onChange?.(event)
  }

  return (
    <div>
      <label
        className={cn(
          'flex h-11.5 items-center gap-2 rounded-md border px-4',
          isError
            ? 'border-action-danger'
            : 'border-border-primary focus-within:border-action-brand-pink',
        )}
      >
        <input
          {...props}
          value={value}
          maxLength={maxLength}
          onChange={handleChange}
          aria-invalid={isError}
          aria-describedby={isError ? errorId : undefined}
          className="min-w-0 flex-1 text-body-16-m text-text-primary caret-action-brand-pink outline-none placeholder:text-text-tertiary"
        />
        {maxLength !== undefined && (
          <span
            aria-hidden
            className={cn(
              'shrink-0 text-caption-13-r',
              isError ? 'text-action-danger' : 'text-text-tertiary',
            )}
          >
            {value.length} / {maxLength}자
          </span>
        )}
      </label>

      {isError && (
        <p id={errorId} role="alert" className="mt-2 text-body-14-r text-action-danger">
          {errorMessage}
        </p>
      )}
    </div>
  )
}
