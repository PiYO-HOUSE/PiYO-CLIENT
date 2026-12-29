import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { expect, it } from 'vitest'

import { routes } from './routes'

it('없는 주소에 접근하면 404 화면을 보여 준다', async () => {
  const router = createMemoryRouter(routes, {
    initialEntries: ['/not-existing-page'],
  })

  render(<RouterProvider router={router} />)

  expect(await screen.findByText('페이지를 찾을 수 없어요')).toBeInTheDocument()
})
