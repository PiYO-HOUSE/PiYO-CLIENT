import type { ComponentProps } from 'react'

interface TextAreaProps extends Omit<ComponentProps<'textarea'>, 'value' | 'className'> {
  value: string
}

export const TextArea = ({ value, maxLength, ...props }: TextAreaProps) => {
  return (
    <label className="flex h-45 flex-col rounded-md border border-border-primary px-4 py-3 focus-within:border-action-brand-pink">
      <textarea
        {...props}
        value={value}
        maxLength={maxLength}
        className="flex-1 resize-none text-body-16-m text-text-primary caret-action-brand-pink outline-none placeholder:text-text-tertiary"
      />
      {maxLength !== undefined && (
        <span aria-hidden className="self-end text-caption-13-r text-text-tertiary">
          {value.length} / {maxLength}자
        </span>
      )}
    </label>
  )
}
