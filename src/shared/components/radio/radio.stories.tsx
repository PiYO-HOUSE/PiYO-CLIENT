import preview from '#.storybook/preview'

import { Radio } from '@shared/components/radio/radio'

const meta = preview.meta({
  component: Radio,
})

export const Default = meta.story({
  args: { 'aria-label': '라디오' },
})

export const Checked = meta.story({
  args: { 'aria-label': '라디오', defaultChecked: true },
})

// name이 같은 라디오끼리는 하나만 선택됨
export const Group = meta.story({
  render: () => (
    <div className="flex gap-4">
      <Radio name="session" aria-label="1회차" defaultChecked />
      <Radio name="session" aria-label="2회차" />
    </div>
  ),
})
