import { QueryClient } from '@tanstack/react-query'
import { isHTTPError } from 'ky'

const MAX_RETRY_COUNT = 2

const checkRetry = (failureCount: number, error: Error) => {
  // 4xx는 다시 요청해도 결과가 같으므로 재시도하지 않음
  if (isHTTPError(error) && error.response.status < 500) {
    return false
  }

  return failureCount < MAX_RETRY_COUNT
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: checkRetry },
  },
})
