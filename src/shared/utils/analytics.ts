import { matchPath } from 'react-router'

import { ROUTE_PATH } from '@shared/constants/path'
import type { ReceiveMethod } from '@shared/types/receive-method'
import { toSafeUrl } from '@shared/utils/safe-url'

declare global {
  interface Window {
    dataLayer?: unknown[]
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] }
  }
}

// 닉네임, 체험 ID, 이메일, 설문 응답은 넣지 않는다.
interface AnalyticsEvents {
  nickname_complete: []
  session_select: []
  signup_guide_complete: []
  apply_complete: [{ receive_method: ReceiveMethod }]
  result_select: [{ result: 'win' | 'lose' }]
  lose_next: [{ action: 'continue' | 'finish' }]
  ticket_complete: [{ receive_method: ReceiveMethod }]
  survey_submit: []
  share_click: []
}

// Production 환경에만 등록
const GA_ID = import.meta.env.VITE_GA_ID
const CLARITY_ID = import.meta.env.VITE_CLARITY_ID

// Clarity를 시작하지 않는 화면
const CLARITY_EXCLUDED_PATHS = [ROUTE_PATH.LOGIN, ROUTE_PATH.KAKAO_CALLBACK, ROUTE_PATH.INVITE]

let isGaStarted = false
let isClarityStarted = false
let previousUrl: string | undefined

const gtag: (...args: unknown[]) => void = function () {
  window.dataLayer = window.dataLayer ?? []
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments)
}

const loadScript = (src: string) => {
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.append(script)
}

const getInitialReferrer = () => {
  const { referrer } = document
  return referrer.startsWith('http') ? toSafeUrl(referrer) : referrer
}

const sendGaPageView = (id: string) => {
  const pageLocation = toSafeUrl(window.location.href)

  gtag('set', {
    page_location: pageLocation,
    page_referrer: previousUrl ?? getInitialReferrer(),
  })
  previousUrl = pageLocation

  if (!isGaStarted) {
    isGaStarted = true
    gtag('js', new Date())
    gtag('config', id, { send_page_view: false })
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${id}`)
  }

  gtag('event', 'page_view')
}

const startClarity = (id: string) => {
  const isExcluded = CLARITY_EXCLUDED_PATHS.some((path) =>
    matchPath(path, window.location.pathname),
  )
  if (isClarityStarted || isExcluded) return

  isClarityStarted = true
  const clarity: NonNullable<Window['clarity']> = function () {
    clarity.q = clarity.q ?? []
    // eslint-disable-next-line prefer-rest-params
    clarity.q.push(arguments)
  }
  window.clarity = window.clarity ?? clarity
  loadScript(`https://www.clarity.ms/tag/${id}`)
}

/** 화면 변경 시 호출, GA4에 페이지 조회 및 필요시 Clarity 실행 **/
export const trackPageView = () => {
  if (GA_ID) sendGaPageView(GA_ID)
  if (CLARITY_ID) startClarity(CLARITY_ID)
}

/** 버튼 클릭 등 사용자 행동을 GA4 이벤트로 전송 **/

export const trackEvent = <Name extends keyof AnalyticsEvents>(
  name: Name,
  ...params: AnalyticsEvents[Name]
) => {
  if (GA_ID) gtag('event', name, ...params)
}
