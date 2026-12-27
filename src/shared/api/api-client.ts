import ky from 'ky'

export const api = ky.create({
  prefix: import.meta.env.VITE_API_BASE_URL,
  retry: {
    // 자동 재시도는 TanStack Query에서만 처리
    shouldRetry: () => false,
    // hook에서 ky.retry()로 직접 요청하는 재시도는 1번까지 허용 (예: 401 재발급 후 재요청)
    limit: 1,
  },
})
