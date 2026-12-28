import { Outlet, useNavigate } from 'react-router'

import { ROUTE_PATH } from '@shared/constants/path'

export const BasicLayout = () => {
  const navigate = useNavigate()

  const handleBack = () => {
    if (window.history.state?.idx > 0) {
      navigate(-1)
    } else {
      navigate(ROUTE_PATH.HOME, { replace: true })
    }
  }

  return (
    <>
      <header>
        <button type="button" onClick={handleBack}>
          뒤로가기
        </button>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}
