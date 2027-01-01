import { useState, type ComponentProps } from 'react'

import preview from '#.storybook/preview'

import { TextArea } from '@shared/components/text-area/text-area'

// 스토리에서도 직접 입력해 볼 수 있도록 값을 관리
const EditableTextArea = ({ value: initialValue, ...props }: ComponentProps<typeof TextArea>) => {
  const [value, setValue] = useState(initialValue)

  return <TextArea {...props} value={value} onChange={(event) => setValue(event.target.value)} />
}

const meta = preview.meta({
  component: TextArea,
  args: {
    'aria-label': '의견',
    placeholder: '좋았던 점이나 아쉬웠던 점을 적어주세요.',
    value: '',
    maxLength: 500,
  },
  // 모바일 화면에서 보이는 너비로 고정
  decorators: [
    (Story) => (
      <div className="w-88">
        <Story />
      </div>
    ),
  ],
  render: (args) => <EditableTextArea key={args.value} {...args} />,
})

export const Default = meta.story()

// 누르지 않아도 포커스 상태를 볼 수 있도록 테두리 색을 고정
export const Focused = meta.story({
  decorators: [
    (Story) => (
      <div className="[&_label:has(>textarea)]:border-action-brand-pink">
        <Story />
      </div>
    ),
  ],
})

export const Filled = meta.story({
  args: { value: '응모 과정을 미리 연습해 볼 수 있어서 좋았어요.' },
})

// 글이 길어지면 스크롤 없이 높이가 늘어나는지 확인
export const LongText = meta.story({
  args: { value: '응모 과정을 미리 연습해 볼 수 있어서 좋았어요. '.repeat(15).trim() },
})

// 피그마처럼 모든 상태를 한눈에 비교
export const AllStates = meta.story({
  render: (args) => (
    <div className="flex flex-col gap-4">
      <EditableTextArea {...args} />
      {/* 실제 포커스는 하나만 가능해서, 테두리 색만 포커스 상태로 고정 */}
      <div className="[&_label:has(>textarea)]:border-action-brand-pink">
        <EditableTextArea {...args} />
      </div>
      <EditableTextArea {...args} value="응모 과정을 미리 연습해 볼 수 있어서 좋았어요." />
    </div>
  ),
})
