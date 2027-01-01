import preview from '#.storybook/preview'

import NorthEastIcon from '@shared/assets/icons/north-east.svg?react'

import { Button } from './button'

const meta = preview.meta({
  title: 'shared/components/Button',
  component: Button,
  args: {
    children: '텍스트',
  },
})

export const Primary = meta.story()

export const Neutral = meta.story({
  args: {
    variant: 'neutral',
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
  },
})

export const WithLeftIcon = meta.story({
  args: {
    leftIcon: <NorthEastIcon className="size-5" />,
  },
})

export const WithRightIcon = meta.story({
  args: {
    rightIcon: <NorthEastIcon className="size-5" />,
  },
})

export const WithBothIcons = meta.story({
  args: {
    leftIcon: <NorthEastIcon className="size-5" />,
    rightIcon: <NorthEastIcon className="size-5" />,
  },
})
