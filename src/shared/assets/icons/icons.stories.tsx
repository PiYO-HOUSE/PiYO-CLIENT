import preview from '#.storybook/preview'

import ChevronDownIcon from '@shared/assets/icons/chevron-down.svg?react'
import ChevronLeftIcon from '@shared/assets/icons/chevron-left.svg?react'
import ChevronRightIcon from '@shared/assets/icons/chevron-right.svg?react'
import ClockIcon from '@shared/assets/icons/clock.svg?react'
import CloseIcon from '@shared/assets/icons/close.svg?react'
import HeartIcon from '@shared/assets/icons/heart.svg?react'
import NorthEastIcon from '@shared/assets/icons/north-east.svg?react'

// 아이콘을 추가하면 이 목록에도 추가
const ICONS = [
  { name: 'chevron-left', Icon: ChevronLeftIcon },
  { name: 'chevron-right', Icon: ChevronRightIcon },
  { name: 'chevron-down', Icon: ChevronDownIcon },
  { name: 'north-east', Icon: NorthEastIcon },
  { name: 'close', Icon: CloseIcon },
  { name: 'clock', Icon: ClockIcon },
  { name: 'heart', Icon: HeartIcon },
]

const meta = preview.meta({
  title: 'shared/Icons',
  component: HeartIcon,
  render: (args) => (
    <ul className="flex flex-wrap gap-6">
      {ICONS.map(({ name, Icon }) => (
        <li key={name} className="flex flex-col items-center gap-2">
          <Icon aria-hidden {...args} />
          <span className="text-body-14-r">{name}</span>
        </li>
      ))}
    </ul>
  ),
})

export const Default = meta.story()

export const Color = meta.story({ args: { className: 'text-red-500' } })

export const Size = meta.story({ args: { className: 'size-12' } })
