import type { RouteObject } from 'react-router'

import { ROUTE_PATH } from '@shared/constants/path'

export const GUIDE_DETAIL_ROUTES: RouteObject[] = [
  {
    path: ROUTE_PATH.GUIDE_SESSION,
    lazy: async () => {
      const { GuideSessionPage } = await import('@pages/guide/session/guide-session-page')
      return { Component: GuideSessionPage }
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
    path: ROUTE_PATH.GUIDE_SIGNUP,
    lazy: async () => {
      const { GuideSignupPage } = await import('@pages/guide/signup/guide-signup-page')
      return { Component: GuideSignupPage }
    },
  },
  {
    path: ROUTE_PATH.GUIDE_APPLY,
    lazy: async () => {
      const { GuideApplyPage } = await import('@pages/guide/apply/guide-apply-page')
      return { Component: GuideApplyPage }
    },
  },
  {
    path: ROUTE_PATH.GUIDE_RESULT,
    lazy: async () => {
      const { GuideResultPage } = await import('@pages/guide/result/guide-result-page')
      return { Component: GuideResultPage }
    },
  },
  {
    path: ROUTE_PATH.GUIDE_TICKET_MOBILE,
    lazy: async () => {
      const { GuideTicketMobilePage } =
        await import('@pages/guide/ticket/mobile/guide-ticket-mobile-page')

      return { Component: GuideTicketMobilePage }
    },
  },
  {
    path: ROUTE_PATH.GUIDE_TICKET_STORE,
    lazy: async () => {
      const { GuideTicketStorePage } =
        await import('@pages/guide/ticket/store/guide-ticket-store-page')

      return { Component: GuideTicketStorePage }
    },
  },
]

export const GUIDE_STANDALONE_ROUTES: RouteObject[] = [
  {
    path: ROUTE_PATH.GUIDE_LOSE,
    lazy: async () => {
      const { GuideLosePage } = await import('@pages/guide/lose/guide-lose-page')
      return { Component: GuideLosePage }
    },
  },
  {
    path: ROUTE_PATH.GUIDE_START,
    lazy: async () => {
      const { GuideStartPage } = await import('@pages/guide/start/guide-start-page')
      return { Component: GuideStartPage }
    },
  },
  {
    path: ROUTE_PATH.GUIDE_NICKNAME,
    lazy: async () => {
      const { GuideNicknamePage } = await import('@pages/guide/nickname/guide-nickname-page')
      return { Component: GuideNicknamePage }
    },
  },
  {
    path: ROUTE_PATH.GUIDE_SURVEY,
    lazy: async () => {
      const { GuideSurveyPage } = await import('@pages/guide/survey/guide-survey-page')
      return { Component: GuideSurveyPage }
    },
  },
  {
    path: ROUTE_PATH.GUIDE_SHARE,
    lazy: async () => {
      const { GuideSharePage } = await import('@pages/guide/share/guide-share-page')
      return { Component: GuideSharePage }
    },
  },
]
