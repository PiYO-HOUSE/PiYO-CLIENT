import type { ComponentType, SVGProps } from 'react'

import preview from '#.storybook/preview'

import HeartIcon from '@shared/assets/icons/heart.svg?react'

// 이 폴더의 SVG를 모두 불러오므로 아이콘을 추가하면 자동으로 표시됨
const iconModules = import.meta.glob<ComponentType<SVGProps<SVGSVGElement>>>('./*.svg', {
  query: '?react',
  import: 'default',
  eager: true,
})

const ICONS = Object.entries(iconModules).map(([path, Icon]) => ({
  name: path.replace('./', '').replace('.svg', ''),
  Icon,
}))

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
