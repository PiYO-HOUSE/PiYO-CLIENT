import { useState } from 'react'

import preview from '#.storybook/preview'

import { StarRating } from '@shared/components/star-rating/star-rating'

const InteractiveStarRating = () => {
  const [score, setScore] = useState(0)

  return <StarRating label="만족도" value={score} onChange={setScore} />
}

const meta = preview.meta({
  component: StarRating,
  args: { label: '만족도', value: 0, onChange: () => {} },
})

export const Default = meta.story()

export const ThreeStars = meta.story({ args: { value: 3 } })

// 별을 누르면 실제 화면처럼 점수가 바뀜
export const Interactive = meta.story({
  render: () => <InteractiveStarRating />,
})
