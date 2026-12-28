import { QueryClient } from '@tanstack/react-query'
import { isHTTPError, isNetworkError } from 'ky'

const MAX_RETRY_COUNT = 2
const DEFAULT_STALE_TIME = 60 * 1000

// 다시 요청하면 성공할 수 있는 5xx, 네트워크 에러만 재시도 (4xx, 타임아웃, JSON 파싱 에러 등은 제외)
const isRetryableError = (error: Error) => {
  if (isHTTPError(error)) {
    return error.response.status >= 500
  }

  return isNetworkError(error)
}

const checkRetry = (failureCount: number, error: Error) => {
  return isRetryableError(error) && failureCount < MAX_RETRY_COUNT
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: checkRetry, staleTime: DEFAULT_STALE_TIME },
  },
})
