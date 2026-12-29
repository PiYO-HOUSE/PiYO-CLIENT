import { sentryVitePlugin } from '@sentry/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// DSN이 등록된 배포에서만 소스맵을 만들어 Sentry에 업로드
const sentryAuthToken = process.env.VITE_SENTRY_DSN && process.env.SENTRY_AUTH_TOKEN

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    sentryAuthToken
      ? sentryVitePlugin({
          org: 'piyo-3p',
          project: 'piyo-client',
          authToken: sentryAuthToken,
          telemetry: false,
          // 업로드한 소스맵은 사이트에 함께 배포되지 않도록 삭제
          sourcemaps: { filesToDeleteAfterUpload: ['dist/**/*.map'] },
          // 업로드에 실패해도 배포는 계속 진행
          errorHandler: (error) => console.warn('Sentry 소스맵 업로드 실패:', error.message),
        })
      : null,
  ],
  build: {
    sourcemap: sentryAuthToken ? 'hidden' : false,
  },
  resolve: {
    // tsconfig.app.json의 paths(@app, @pages, @features, @entities, @shared)를 그대로 사용
    tsconfigPaths: true,
  },
})
