import { useId, type ComponentProps } from 'react'

import { cn } from '@shared/utils/cn'

interface InputProps extends Omit<ComponentProps<'input'>, 'value' | 'className'> {
  value: string
  errorMessage?: string
}

export const Input = ({ value, maxLength, errorMessage, ...props }: InputProps) => {
  const errorId = useId()
  const isError = Boolean(errorMessage)

  return (
    <div>
      <label
        className={cn(
          'flex items-center gap-2 rounded-md border px-4 py-3',
          isError
            ? 'border-action-danger'
            : 'border-border-primary focus-within:border-action-brand-pink',
        )}
      >
        <input
          {...props}
          value={value}
          maxLength={maxLength}
          aria-invalid={isError}
          aria-describedby={isError ? errorId : undefined}
          className="min-w-0 flex-1 text-body-16-m text-text-primary caret-action-brand-pink outline-none placeholder:text-text-tertiary"
        />
        {maxLength !== undefined && (
          <span
            aria-hidden
            className={cn(
              'shrink-0 text-caption-11-r',
              //   caption13r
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
