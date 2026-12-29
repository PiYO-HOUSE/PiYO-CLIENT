import { matchPath } from 'react-router'

import { ROUTE_PATH } from '@shared/constants/path'

// 외부 도구로 보낼 주소에서 쿼리는 utm_*만 남기고, 초대 코드 제거
export const toSafeUrl = (href: string) => {
  if (!URL.canParse(href, window.location.origin)) return ''

  const { origin, pathname, searchParams } = new URL(href, window.location.origin)
  const utmParams = new URLSearchParams(
    [...searchParams].filter(([key]) => key.startsWith('utm_')),
  ).toString()
  const safePathname = matchPath(ROUTE_PATH.INVITE, pathname) ? ROUTE_PATH.INVITE : pathname

  return `${origin}${safePathname}${utmParams && `?${utmParams}`}`
}
