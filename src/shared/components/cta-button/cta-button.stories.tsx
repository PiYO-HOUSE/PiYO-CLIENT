import preview from '#.storybook/preview'

import { CtaButton } from './cta-button'

const meta = preview.meta({
  title: 'shared/components/CtaButton',
  component: CtaButton,
  args: {
    children: '가입 완료',
  },
})

export const Primary = meta.story()

export const Neutral = meta.story({
  args: {
    variant: 'neutral',
    children: '낙첨',
  },
})

export const PrimaryDisabled = meta.story({
  args: {
    disabled: true,
  },
})

export const NeutralDisabled = meta.story({
  args: {
    variant: 'neutral',
    disabled: true,
    children: '낙첨',
  },
})
