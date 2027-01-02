import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'

import { BottomSheet } from '@shared/components/bottom-sheet/bottom-sheet'
import { useBottomSheet } from '@shared/hooks/use-bottom-sheet'

const GuidePage = () => {
  const { isOpen, openSheet, closeSheet, moveFromSheet } = useBottomSheet('step')

  return (
    <>
      <h1>가이드</h1>
      <input aria-label="닉네임" />
      <button type="button" onClick={openSheet}>
        단계 이동
      </button>
      <BottomSheet isOpen={isOpen} title="단계 선택" onClose={closeSheet}>
        <button type="button" onClick={() => moveFromSheet('/apply')}>
          응모
        </button>
      </BottomSheet>
    </>
  )
}

// 홈 → 가이드 순서로 들어온 상태에서 시트를 여는 공통 함수
const renderOpenSheet = async () => {
  const user = userEvent.setup()
  const router = createMemoryRouter(
    [
      { path: '/', element: <h1>홈</h1> },
      { path: '/guide', element: <GuidePage /> },
      { path: '/apply', element: <h1>응모 안내</h1> },
    ],
    { initialEntries: ['/', '/guide'] },
  )

  render(<RouterProvider router={router} />)
  await user.type(screen.getByLabelText('닉네임'), '피요')
  await user.click(screen.getByRole('button', { name: '단계 이동' }))

  return { router, user, dialog: await screen.findByRole('dialog', { name: '단계 선택' }) }
}

const goBack = (router: ReturnType<typeof createMemoryRouter>) => act(() => router.navigate(-1))

const expectSheetClosed = () =>
  waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())

describe('바텀시트 뒤로가기', () => {
  it('뒤로가기를 누르면 시트만 닫히고 입력값이 유지된다', async () => {
    const { router } = await renderOpenSheet()

    await goBack(router)

    await expectSheetClosed()
    expect(router.state.location.pathname).toBe('/guide')
    expect(screen.getByLabelText('닉네임')).toHaveValue('피요')
  })

  it.each(['닫기 버튼', '배경', 'ESC'])(
    '%s으로 닫은 뒤 뒤로가기를 누르면 직전 화면으로 이동한다',
    async (closeMethod) => {
      const { router, user, dialog } = await renderOpenSheet()

      if (closeMethod === '닫기 버튼') {
        await user.click(screen.getByRole('button', { name: '닫기' }))
      } else if (closeMethod === '배경') {
        await user.click(dialog)
      } else {
        // jsdom은 ESC로 cancel 이벤트를 만들지 않아 직접 보낸다
        act(() => {
          dialog.dispatchEvent(new Event('cancel', { cancelable: true }))
        })
      }

      await expectSheetClosed()
      expect(router.state.location.pathname).toBe('/guide')

      await goBack(router)
      expect(router.state.location.pathname).toBe('/')
    },
  )

  it('닫기 버튼을 연달아 눌러도 시트만 닫힌다', async () => {
    const { router } = await renderOpenSheet()
    const closeButton = screen.getByRole('button', { name: '닫기' })

    act(() => {
      closeButton.click()
      closeButton.click()
    })

    await expectSheetClosed()
    expect(router.state.location.pathname).toBe('/guide')
  })

  it('시트에서 다른 화면으로 이동한 뒤 뒤로가기를 누르면 시트가 닫힌 화면으로 돌아온다', async () => {
    const { router, user } = await renderOpenSheet()

    await user.click(screen.getByRole('button', { name: '응모' }))
    expect(await screen.findByRole('heading', { name: '응모 안내' })).toBeInTheDocument()

    await goBack(router)

    expect(await screen.findByRole('heading', { name: '가이드' })).toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
