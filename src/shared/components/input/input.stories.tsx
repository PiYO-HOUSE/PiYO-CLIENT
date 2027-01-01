import { useState, type ComponentProps } from 'react'

import preview from '#.storybook/preview'

import { Input } from '@shared/components/input/input'

// 스토리에서도 직접 입력해 볼 수 있도록 값을 관리
const EditableInput = ({ value: initialValue, ...props }: ComponentProps<typeof Input>) => {
  const [value, setValue] = useState(initialValue)

  return <Input {...props} value={value} onChange={(event) => setValue(event.target.value)} />
}

const meta = preview.meta({
  component: Input,
  args: {
    'aria-label': '닉네임',
    placeholder: '닉네임을 입력해 주세요.',
    value: '',
    maxLength: 6,
  },
  // 모바일 화면에서 보이는 너비로 고정
  decorators: [
    (Story) => (
      <div className="w-88">
        <Story />
      </div>
    ),
  ],
  render: (args) => <EditableInput key={args.value} {...args} />,
})

export const Default = meta.story()

export const Focused = meta.story({
  args: { value: '메론' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('textbox'))
  },
})

export const Filled = meta.story({
  args: { value: '메론이' },
})

export const Error = meta.story({
  args: { value: '메', errorMessage: '닉네임은 2자 이상 입력해 주세요.' },
})

export const WithoutMaxLength = meta.story({
  args: {
    'aria-label': '이메일',
    placeholder: '이메일을 입력해 주세요.',
    maxLength: undefined,
  },
})

// 좁은 화면에서도 글자 수가 테두리 안에 남는지 확인
export const Narrow = meta.story({
  args: { value: '메론이메론이' },
  decorators: [
    (Story) => (
      <div className="w-40">
        <Story />
      </div>
    ),
  ],
})

// 피그마처럼 모든 상태를 한눈에 비교
export const AllStates = meta.story({
  render: (args) => (
    <div className="flex flex-col gap-4">
      <EditableInput {...args} />
      {/* 실제 포커스는 하나만 가능해서, 테두리 색만 포커스 상태로 고정 */}
      <div className="flex flex-col gap-4 [&_label:has(>input)]:border-action-brand-pink">
        <EditableInput {...args} />
        <EditableInput {...args} value="메론" />
      </div>
      <EditableInput {...args} value="메론이" />
      <EditableInput {...args} value="메" errorMessage="닉네임은 2자 이상 입력해 주세요." />
    </div>
  ),
})
