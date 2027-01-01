import type { ComponentProps, ChangeEvent } from 'react'

interface TextAreaProps extends Omit<ComponentProps<'textarea'>, 'value' | 'className'> {
  value: string
}

export const TextArea = ({ value, maxLength, onChange, ...props }: TextAreaProps) => {
  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    // 한글은 조합 중에 maxLength를 넘길 수 있어서, 넘치는 입력은 무시 (지우는 건 허용)
    const nextLength = event.target.value.length
    if (maxLength !== undefined && nextLength > maxLength && nextLength > value.length) return

    onChange?.(event)
  }
  return (
    <label className="flex min-h-44.5 flex-col gap-1 rounded-md border border-border-primary px-4 py-3 focus-within:border-action-brand-pink">
      <textarea
        {...props}
        value={value}
        onChange={handleChange}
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
