import { matchPath } from 'react-router'

declare global {
  interface Window {
    dataLayer?: unknown[]
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] }
  }
}

// Production 환경에만 등록
const GA_ID = import.meta.env.VITE_GA_ID
const CLARITY_ID = import.meta.env.VITE_CLARITY_ID

// 주소에 초대 코드 들어가는 화면
const INVITE_PATH = '/invite/:code'

// Clarity를 시작하지 않는 화면
const CLARITY_EXCLUDED_PATHS = ['/login', '/auth/kakao/callback', INVITE_PATH]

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

// 쿼리는 utm_* 만 남기기.
const toSafeUrl = (href: string) => {
  const { origin, pathname, searchParams } = new URL(href)
  const utmParams = new URLSearchParams(
    [...searchParams].filter(([key]) => key.startsWith('utm_')),
  ).toString()
  const safePathname = matchPath(INVITE_PATH, pathname) ? INVITE_PATH : pathname

  return `${origin}${safePathname}${utmParams && `?${utmParams}`}`
}

const getInitialReferrer = () => {
  const { referrer } = document
  return referrer.startsWith(`${window.location.origin}/`) ? toSafeUrl(referrer) : referrer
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
