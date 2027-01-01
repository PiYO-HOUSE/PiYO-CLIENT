import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { showToast } from '@shared/components/toast/toast-store'
import { Toaster } from '@shared/components/toast/toaster'

const advanceTime = (ms: number) => act(() => vi.advanceTimersByTime(ms))

describe('토스트', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    render(<Toaster />)
  })

  afterEach(() => {
    // 다음 테스트에 토스트가 남지 않도록 닫은 뒤 정리
    act(() => vi.runAllTimers())
    vi.useRealTimers()
  })

  it('호출하면 문구를 보여 준다', () => {
    act(() => showToast('링크를 복사했어요!'))

    expect(screen.getByRole('status')).toHaveTextContent('링크를 복사했어요!')
  })

  it('2.5초가 지나면 닫힌다', () => {
    act(() => showToast('링크를 복사했어요!'))

    advanceTime(2499)
    expect(screen.getByText('링크를 복사했어요!')).toBeInTheDocument()

    advanceTime(1)
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('떠 있는 중에 다시 호출하면 새 문구만 보여 주고 2.5초를 다시 센다', () => {
    act(() => showToast('첫 번째'))
    advanceTime(2000)
    act(() => showToast('두 번째'))

    expect(screen.getByRole('status')).toHaveTextContent(/^두 번째$/)

    advanceTime(2499)
    expect(screen.getByText('두 번째')).toBeInTheDocument()

    advanceTime(1)
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })
})
