import { NavLink, Outlet } from 'react-router'

import { ROUTE_PATH } from '@shared/constants/path'

const TABS = [
  { path: ROUTE_PATH.HOME, label: '홈' },
  { path: ROUTE_PATH.CALENDAR, label: '캘린더' },
  { path: ROUTE_PATH.GUIDE, label: '가이드' },
  { path: ROUTE_PATH.DMATE, label: '덕메' },
  { path: ROUTE_PATH.MY, label: '마이' },
]

// TODO: 공통 BottomNav 구현 후 교체
export const TabLayout = () => {
  return (
    <>
      <main style={{ minHeight: 'calc(100dvh - 56px)' }}>
        <Outlet />
      </main>
      <nav
        aria-label="하단 탭"
        style={{
          position: 'sticky',
          bottom: 0,
          display: 'flex',
          justifyContent: 'space-around',
          background: 'white',
          padding: '16px',
        }}
      >
        {TABS.map(({ path, label }) => (
          <NavLink
            key={path}
            to={path}
            end
            style={({ isActive }) => ({
              fontWeight: isActive ? 'bold' : 'normal',
              textDecoration: isActive ? 'underline' : 'none',
            })}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </>
  )
}
