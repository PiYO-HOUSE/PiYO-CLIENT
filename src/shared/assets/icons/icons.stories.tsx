import preview from '#.storybook/preview'

import HeartIcon from '@shared/assets/icons/heart.svg?react'

const meta = preview.meta({
  title: 'shared/Icons',
  component: HeartIcon,
})

export const Default = meta.story()

export const Color = meta.story({ args: { className: 'text-red-500' } })

export const Size = meta.story({ args: { className: 'size-12' } })
