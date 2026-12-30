import preview from '#.storybook/preview'

import globalCss from '@app/styles/global.css?raw'

// global.css에서 토큰을 읽어 오므로, 토큰을 추가하거나 바꾸면 스토리에도 자동으로 반영됨
const TOKENS = [...globalCss.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => ({
  name,
  value,
}))

const getTokenValue = (name: string) => TOKENS.find((token) => token.name === name)?.value

// 'color-'처럼 앞부분이 같은 토큰만 모으고, 이름에서 앞부분은 제거
const getTokensByPrefix = (prefix: string) =>
  TOKENS.filter(({ name }) => name.startsWith(prefix)).map(({ name, value }) => ({
    name: name.slice(prefix.length),
    value,
  }))

const COLORS = getTokensByPrefix('color-')
const BASE_COLORS = COLORS.filter(({ value }) => value.startsWith('#'))
const SEMANTIC_COLORS = COLORS.filter(({ value }) => !value.startsWith('#'))
const BASE_COLOR_GROUPS = [...new Set(BASE_COLORS.map(({ name }) => name.split('-')[0]))]

// 'text-title-20-sb--line-height' 같은 세부 값은 제외하고 글자 스타일 이름만 남김
const TYPOGRAPHIES = getTokensByPrefix('text-').filter(({ name }) => !name.includes('--'))
const RADIUSES = getTokensByPrefix('radius-')

// 'var(--color-gray-900)'처럼 다른 토큰을 가리키는 값을 실제 색상 값으로 변환
const convertToColorValue = (value: string) => {
  const referenceName = value.match(/^var\(--(.+)\)$/)?.[1]

  return referenceName ? getTokenValue(referenceName) : value
}

const meta = preview.meta({
  title: 'app/Design Tokens',
})

export const BaseColor = meta.story({
  render: () => (
    <div className="flex flex-col gap-6">
      {BASE_COLOR_GROUPS.map((group) => (
        <ul key={group} className="flex flex-wrap gap-3">
          {BASE_COLORS.filter(({ name }) => name.split('-')[0] === group).map(({ name, value }) => (
            <li key={name} className="w-20 text-xs">
              <div
                className="mb-1 h-12 rounded-sm border border-gray-200"
                style={{ backgroundColor: value }}
              />
              <p className="font-semibold">{name}</p>
              <p>{value}</p>
            </li>
          ))}
        </ul>
      ))}
    </div>
  ),
})

export const SemanticColor = meta.story({
  render: () => (
    <ul className="flex flex-col gap-3">
      {SEMANTIC_COLORS.map(({ name, value }) => (
        <li key={name} className="flex items-center gap-3 text-xs">
          <div
            className="size-12 rounded-sm border border-gray-200"
            style={{ backgroundColor: convertToColorValue(value) }}
          />
          <div>
            <p className="font-semibold">{name}</p>
            <p>{value}</p>
          </div>
        </li>
      ))}
    </ul>
  ),
})

export const Typography = meta.story({
  render: () => (
    <ul className="flex flex-col gap-6">
      {TYPOGRAPHIES.map(({ name, value }) => (
        <li key={name}>
          <p className="text-xs">{`text-${name}`}</p>
          <p
            style={{
              fontSize: value,
              lineHeight: getTokenValue(`text-${name}--line-height`),
              letterSpacing: getTokenValue(`text-${name}--letter-spacing`),
              fontWeight: getTokenValue(`text-${name}--font-weight`),
            }}
          >
            다람쥐 헌 쳇바퀴에 타고파 PiYO 123
          </p>
        </li>
      ))}
    </ul>
  ),
})

export const Radius = meta.story({
  render: () => (
    <ul className="flex flex-wrap gap-6">
      {RADIUSES.map(({ name, value }) => (
        <li key={name} className="text-xs">
          <div className="mb-1 size-20 bg-pink-200" style={{ borderRadius: value }} />
          <p className="font-semibold">{`rounded-${name}`}</p>
          <p>{value}</p>
        </li>
      ))}
    </ul>
  ),
})
