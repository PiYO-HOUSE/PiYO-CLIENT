import * as Sentry from '@sentry/react'

import { toSafeUrl } from '@shared/utils/safe-url'

const SENTRY_DSN = import.meta.env.VITE_SENTRY_DSN

// 에러 직전의 행동 기록(화면 이동, API 요청)에서 주소가 들어가는 항목
const URL_KEYS = ['url', 'from', 'to']

export const initSentry = () => {
  if (!SENTRY_DSN) return

  Sentry.init({
    dsn: SENTRY_DSN,
    environment: import.meta.env.VITE_SENTRY_ENVIRONMENT ?? 'production',
    // 쿠키나 사용자 정보는 수집하지 않는다.
    dataCollection: {
      userInfo: false,
      cookies: false,
      httpHeaders: false,
      httpBodies: [],
      urlQueryParams: false,
    },
    beforeBreadcrumb: (breadcrumb) => {
      const { data } = breadcrumb
      if (!data) return breadcrumb

      const safeData = Object.fromEntries(
        Object.entries(data).map(([key, value]) => [
          key,
          URL_KEYS.includes(key) && typeof value === 'string' ? toSafeUrl(value) : value,
        ]),
      )
      return { ...breadcrumb, data: safeData }
    },
    beforeSend: (event) => {
      if (event.request) event.request = { url: toSafeUrl(window.location.href) }
      return event
    },
  })
}
