import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@app/styles/global.css'

import App from './App'
import { initSentry } from './sentry'

initSentry()

// 개발 환경에서 VITE_ENABLE_MSW가 'true'일 때만 API 요청을 가짜 응답으로 대체
const enableMocking = async () => {
  if (!import.meta.env.DEV || import.meta.env.VITE_ENABLE_MSW !== 'true') return

  const { worker } = await import('@app/mocks/browser')
  await worker.start()
}

const renderApp = () => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

// 첫 요청부터 가로챌 수 있도록 MSW 준비가 끝난 뒤 렌더링 (실패해도 화면은 표시)
enableMocking()
  .catch((error: unknown) => console.error('MSW를 시작하지 못했습니다.', error))
  .then(renderApp)
