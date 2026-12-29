import { useEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'

import { trackPageView } from '@shared/utils/analytics'

export const RootLayout = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    trackPageView()
  }, [pathname])

  return (
    <>
      <Outlet />
      <ScrollRestoration />
    </>
  )
}
