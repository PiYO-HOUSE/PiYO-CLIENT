import type { RouteObject } from 'react-router'

import { BasicLayout } from '@app/layouts/basic-layout'
import { RootLayout } from '@app/layouts/root-layout'
import { TabLayout } from '@app/layouts/tab-layout'

import { ErrorPage } from '@pages/error/error-page'
import { HomePage } from '@pages/home/home-page'
import { NotFoundPage } from '@pages/not-found/not-found-page'

import { ROUTE_PATH } from '@shared/constants/path'

import { GUIDE_DETAIL_ROUTES, GUIDE_STANDALONE_ROUTES } from './guide-routes'

export const ROUTES: RouteObject[] = [
  {
    Component: RootLayout,
    HydrateFallback: () => null,
    ErrorBoundary: ErrorPage,
    children: [
      {
        // 하단 탭바가 있는 화면
        Component: TabLayout,
        children: [
          { path: ROUTE_PATH.HOME, Component: HomePage },
          {
            path: ROUTE_PATH.CALENDAR,
            lazy: async () => {
              const { CalendarPage } = await import('@pages/calendar/calendar-page')
              return { Component: CalendarPage }
            },
          },
          {
            path: ROUTE_PATH.GUIDE,
            lazy: async () => {
              const { GuidePage } = await import('@pages/guide/guide-page')
              return { Component: GuidePage }
            },
          },
          {
            path: ROUTE_PATH.DMATE,
            lazy: async () => {
              const { DmatePage } = await import('@pages/dmate/dmate-page')
              return { Component: DmatePage }
            },
          },
          {
            path: ROUTE_PATH.MY,
            lazy: async () => {
              const { MyPage } = await import('@pages/my/my-page')
              return { Component: MyPage }
            },
          },
        ],
      },
      {
        Component: BasicLayout,
        children: [
          {
            path: ROUTE_PATH.CONCERT_DETAIL,
            lazy: async () => {
              const { ConcertDetailPage } =
                await import('@pages/concert-detail/concert-detail-page')
              return { Component: ConcertDetailPage }
            },
          },
          {
            path: ROUTE_PATH.DMATE_INVITE,
            lazy: async () => {
              const { DmateInvitePage } = await import('@pages/dmate-invite/dmate-invite-page')
              return { Component: DmateInvitePage }
            },
          },

          ...GUIDE_DETAIL_ROUTES,
        ],
      },
      {
        path: ROUTE_PATH.LOGIN,
        lazy: async () => {
          const { LoginPage } = await import('@pages/login/login-page')
          return { Component: LoginPage }
        },
      },
      {
        path: ROUTE_PATH.KAKAO_CALLBACK,
        lazy: async () => {
          const { KakaoCallbackPage } = await import('@pages/kakao-callback/kakao-callback-page')
          return { Component: KakaoCallbackPage }
        },
      },
      {
        path: ROUTE_PATH.ONBOARDING,
        lazy: async () => {
          const { OnboardingPage } = await import('@pages/onboarding/onboarding-page')
          return { Component: OnboardingPage }
        },
      },
      {
        path: ROUTE_PATH.INVITE,
        lazy: async () => {
          const { InvitePage } = await import('@pages/invite/invite-page')
          return { Component: InvitePage }
        },
      },

      ...GUIDE_STANDALONE_ROUTES,

      { path: '*', Component: NotFoundPage },
    ],
  },
]
