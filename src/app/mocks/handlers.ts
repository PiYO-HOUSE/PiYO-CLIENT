import { http, HttpResponse } from 'msw/http'

export const handlers = [
  // 동작 확인용 예시. `*`는 서버 주소와 관계없이 경로만 맞으면 가로챈다
  http.get('*/mock-test', () => HttpResponse.json({ message: 'MSW 동작 확인' })),
]
