import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { StarRating } from '@shared/components/star-rating/star-rating'

describe('별점', () => {
  it('누른 별의 점수를 onChange로 전달한다', () => {
    const handleChange = vi.fn()
    render(<StarRating label="만족도" value={0} onChange={handleChange} />)

    fireEvent.click(screen.getByRole('radio', { name: '3점' }))

    expect(handleChange).toHaveBeenCalledWith(3)
  })

  it('value에 해당하는 점수만 선택된 상태로 표시한다', () => {
    render(<StarRating label="만족도" value={3} onChange={() => {}} />)

    expect(screen.getByRole('radio', { checked: true })).toHaveAccessibleName('3점')
  })
})
