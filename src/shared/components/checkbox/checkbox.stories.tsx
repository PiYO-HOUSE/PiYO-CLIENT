import preview from '#.storybook/preview'

import { Checkbox } from '@shared/components/checkbox/checkbox'

const meta = preview.meta({
  component: Checkbox,
})

export const Default = meta.story({
  args: { 'aria-label': '체크박스' },
})

export const Checked = meta.story({
  args: { 'aria-label': '체크박스', defaultChecked: true },
})
