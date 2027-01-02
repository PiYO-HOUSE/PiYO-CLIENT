import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { BottomSheet } from '@shared/components/bottom-sheet/bottom-sheet'

const renderSheet = () => {
  const handleClose = vi.fn()
  const renderResult = render(
    <BottomSheet isOpen title="단계 선택" onClose={handleClose}>
      시트 내용
    </BottomSheet>,
  )

  return { ...renderResult, handleClose, dialog: screen.getByRole('dialog', { name: '단계 선택' }) }
}

describe('바텀시트', () => {
  it('닫기 버튼을 누르면 onClose를 호출한다', async () => {
    const { handleClose } = renderSheet()

    await userEvent.click(screen.getByRole('button', { name: '닫기' }))

    expect(handleClose).toHaveBeenCalledOnce()
  })

  it('배경을 누르면 onClose를 호출한다', async () => {
    const { handleClose, dialog } = renderSheet()

    await userEvent.click(dialog)

    expect(handleClose).toHaveBeenCalledOnce()
  })

  it('ESC를 누르면 onClose를 호출한다', () => {
    const { handleClose, dialog } = renderSheet()

    // jsdom은 ESC로 cancel 이벤트를 만들지 않아 직접 보낸다
    act(() => {
      dialog.dispatchEvent(new Event('cancel', { cancelable: true }))
    })

    expect(handleClose).toHaveBeenCalledOnce()
  })

  it('시트 안쪽을 누르면 닫히지 않는다', async () => {
    const { handleClose } = renderSheet()

    await userEvent.click(screen.getByText('시트 내용'))

    expect(handleClose).not.toHaveBeenCalled()
  })

  it('열려 있는 동안 뒤쪽 화면 스크롤을 막고, 닫히면 되돌린다', () => {
    const { rerender, handleClose } = renderSheet()
    expect(document.body).toHaveStyle({ overflow: 'hidden' })

    rerender(
      <BottomSheet isOpen={false} title="단계 선택" onClose={handleClose}>
        시트 내용
      </BottomSheet>,
    )

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(document.body).not.toHaveStyle({ overflow: 'hidden' })
  })
})
