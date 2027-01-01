import type { ComponentProps } from 'react'

interface TextAreaProps extends Omit<ComponentProps<'textarea'>, 'value' | 'className'> {
  value: string
}

export const TextArea = ({ value, maxLength, ...props }: TextAreaProps) => {
  return (
    <label className="flex min-h-44.5 flex-col gap-1 rounded-md border border-border-primary px-4 py-3 focus-within:border-action-brand-pink">
      <textarea
        {...props}
        value={value}
        maxLength={maxLength}
        className="field-sizing-content flex-1 resize-none text-body-16-m [word-break:normal] text-text-primary caret-action-brand-pink outline-none placeholder:text-text-tertiary"
      />
      {maxLength !== undefined && (
        <span aria-hidden className="self-end text-caption-13-r text-text-tertiary">
          {value.length} / {maxLength}자
        </span>
      )}
    </label>
  )
}
