import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'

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
    ['/', '홈'],
    ['/calendar', '캘린더'],
    ['/guide', '가이드'],
    ['/dmate', '덕메'],
    ['/my', '마이'],
    ['/login', '로그인'],
  ])('%s에 접근하면 %s 화면을 보여 준다', async (path, title) => {
    renderRouter(path)

    expect(await screen.findByRole('heading', { name: title, level: 1 })).toBeInTheDocument()
  })
})

describe('공연 상세 라우팅', () => {
  it.each(['123', '456'])('주소에 있는 공연 ID %s를 화면에 표시한다', async (concertId) => {
    renderRouter(`/concerts/${concertId}`)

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
