import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, generatePath, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'

import { ROUTE_PATH } from '@shared/constants/path'

import { ROUTES } from './routes'

// 지정한 주소에서 라우터를 실행하는 공통 함수
const renderRouter = (path: string) => {
  const router = createMemoryRouter(ROUTES, {
    initialEntries: [path],
  })

  render(<RouterProvider router={router} />)

  return router
}

describe('페이지 라우팅', () => {
  it.each([
    [ROUTE_PATH.HOME, '홈'],
    [ROUTE_PATH.CALENDAR, '캘린더'],
    [ROUTE_PATH.GUIDE, '가이드'],
    [ROUTE_PATH.DMATE, '덕메'],
    [ROUTE_PATH.MY, '마이'],
    [ROUTE_PATH.LOGIN, '로그인'],
  ])('%s에 접근하면 %s 화면을 보여 준다', async (path, title) => {
    renderRouter(path)

    expect(await screen.findByRole('heading', { name: title, level: 1 })).toBeInTheDocument()
  })
})

describe('공연 상세 라우팅', () => {
  it.each(['123', '456'])('주소에 있는 공연 ID %s를 화면에 표시한다', async (concertId) => {
    renderRouter(generatePath(ROUTE_PATH.CONCERT_DETAIL, { concertId }))

    expect(
      await screen.findByRole('heading', {
        name: `공연 상세 ${concertId}`,
        level: 1,
      }),
    ).toBeInTheDocument()
  })
})

describe('존재하지 않는 경로', () => {
  it.each(['/not-existing-page', '/calendar/not-existing-page'])(
    '%s에 접근하면 404 화면을 보여 준다',
    async (path) => {
      renderRouter(path)

      expect(
        await screen.findByRole('heading', {
          name: '페이지를 찾을 수 없어요',
          level: 1,
        }),
      ).toBeInTheDocument()
    },
  )
})

// lazy 로딩이 끝난 뒤 레이아웃의 표시 여부를 확인한다.
describe('레이아웃 표시', () => {
  it.each([
    [ROUTE_PATH.HOME, '홈'],
    [ROUTE_PATH.CALENDAR, '캘린더'],
    [ROUTE_PATH.DMATE, '덕메'],
    [ROUTE_PATH.MY, '마이'],
  ])('%s에는 하단 탭만 표시한다', async (path, title) => {
    renderRouter(path)

    await screen.findByRole('heading', { name: title, level: 1 })

    expect(screen.getByRole('navigation', { name: '하단 탭' })).toBeInTheDocument()
    expect(screen.queryByRole('banner')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: '뒤로가기' })).not.toBeInTheDocument()
  })

  it.each([
    [ROUTE_PATH.GUIDE, '가이드'],
    [ROUTE_PATH.GUIDE_SESSION, '공연과 회차 선택'],
    [generatePath(ROUTE_PATH.CONCERT_DETAIL, { concertId: '123' }), '공연 상세 123'],
    [ROUTE_PATH.DMATE_INVITE, '덕메 초대'],
  ])('%s에는 뒤로가기 헤더만 표시한다', async (path, title) => {
    renderRouter(path)

    await screen.findByRole('heading', { name: title, level: 1 })

    const header = screen.getByRole('banner')
    expect(within(header).getByRole('button', { name: '뒤로가기' })).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: '하단 탭' })).not.toBeInTheDocument()
  })

  it.each([
    [ROUTE_PATH.LOGIN, '로그인'],
    [ROUTE_PATH.GUIDE_LOSE, '낙첨 안내'],
    [ROUTE_PATH.KAKAO_CALLBACK, '카카오 콜백'],
    [ROUTE_PATH.ONBOARDING, '온보딩'],
    [generatePath(ROUTE_PATH.INVITE, { code: 'test-code' }), '초대 수락 test-code'],
    ['/not-existing-page', '페이지를 찾을 수 없어요'],
  ])('%s에는 뒤로가기 헤더와 하단 탭을 표시하지 않는다', async (path, title) => {
    renderRouter(path)

    await screen.findByRole('heading', { name: title, level: 1 })

    expect(screen.queryByRole('banner')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: '뒤로가기' })).not.toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: '하단 탭' })).not.toBeInTheDocument()
  })
})

describe('하단 탭 이동', () => {
  it('가이드 탭으로 이동하면 하단 탭 대신 뒤로가기 헤더를 표시한다', async () => {
    const user = userEvent.setup()
    const router = renderRouter(ROUTE_PATH.HOME)

    await screen.findByRole('heading', { name: '홈', level: 1 })

    const tabs = within(screen.getByRole('navigation', { name: '하단 탭' }))
    await user.click(tabs.getByRole('link', { name: '가이드' }))

    expect(await screen.findByRole('heading', { name: '가이드', level: 1 })).toBeInTheDocument()
    expect(router.state.location.pathname).toBe(ROUTE_PATH.GUIDE)
    expect(screen.queryByRole('navigation', { name: '하단 탭' })).not.toBeInTheDocument()
    expect(
      within(screen.getByRole('banner')).getByRole('button', { name: '뒤로가기' }),
    ).toBeInTheDocument()
  })

  it.each([
    [ROUTE_PATH.CALENDAR, '캘린더', ROUTE_PATH.HOME, '홈'],
    [ROUTE_PATH.HOME, '홈', ROUTE_PATH.CALENDAR, '캘린더'],
    [ROUTE_PATH.HOME, '홈', ROUTE_PATH.DMATE, '덕메'],
    [ROUTE_PATH.HOME, '홈', ROUTE_PATH.MY, '마이'],
  ])(
    '%s(%s)에서 %s(%s) 탭으로 이동한다',
    async (startPath, startTitle, targetPath, targetTitle) => {
      const user = userEvent.setup()
      const router = renderRouter(startPath)

      await screen.findByRole('heading', { name: startTitle, level: 1 })

      const tabs = within(screen.getByRole('navigation', { name: '하단 탭' }))
      const previousTab = tabs.getByRole('link', { name: startTitle })
      expect(previousTab).toHaveAttribute('aria-current', 'page')

      await user.click(tabs.getByRole('link', { name: targetTitle }))

      expect(
        await screen.findByRole('heading', { name: targetTitle, level: 1 }),
      ).toBeInTheDocument()
      expect(router.state.location.pathname).toBe(targetPath)

      // 새 탭 하나만 선택되고 이전 탭의 선택 표시는 해제되어야 한다.
      const currentTabs = within(screen.getByRole('navigation', { name: '하단 탭' }))
      expect(currentTabs.getByRole('link', { name: targetTitle })).toHaveAttribute(
        'aria-current',
        'page',
      )
      expect(currentTabs.getAllByRole('link', { current: 'page' })).toHaveLength(1)
      expect(previousTab).not.toHaveAttribute('aria-current')
    },
  )
})

describe('뒤로가기', () => {
  it.each([
    [generatePath(ROUTE_PATH.CONCERT_DETAIL, { concertId: '123' }), '공연 상세 123'],
    [ROUTE_PATH.DMATE_INVITE, '덕메 초대'],
  ])('%s에 바로 접근한 뒤 뒤로가기를 누르면 홈으로 이동한다', async (path, title) => {
    const user = userEvent.setup()
    const previousHistoryState = window.history.state

    // BasicLayout이 브라우저 기록의 idx를 확인하므로 직접 진입 상태로 설정한다.
    // 메모리 라우터의 이동 기록과 window.history는 서로 별개다.
    window.history.replaceState({ idx: 0 }, '')

    try {
      const router = renderRouter(path)

      await screen.findByRole('heading', { name: title, level: 1 })
      await user.click(screen.getByRole('button', { name: '뒤로가기' }))

      expect(await screen.findByRole('heading', { name: '홈', level: 1 })).toBeInTheDocument()
      expect(router.state.location.pathname).toBe(ROUTE_PATH.HOME)
      expect(screen.queryByRole('button', { name: '뒤로가기' })).not.toBeInTheDocument()
    } finally {
      // 테스트가 실패해도 브라우저 기록 상태는 원래대로 돌려놓는다.
      window.history.replaceState(previousHistoryState, '')
    }
  })
})
