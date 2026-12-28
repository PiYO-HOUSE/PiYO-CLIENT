import { sentryVitePlugin } from '@sentry/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import svgr from 'vite-plugin-svgr'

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
          sourcemaps: { delete: true },
          // 업로드에 실패해도 배포는 계속 진행
          errorHandler: (error) => console.warn('Sentry 소스맵 업로드 실패:', error.message),
        })
      : null,
    // `*.svg?react`로 불러온 SVG만 React 컴포넌트로 변환
    svgr({
      svgrOptions: {
        plugins: ['@svgr/plugin-svgo', '@svgr/plugin-jsx'],
        svgoConfig: {
          plugins: [
            {
              name: 'preset-default',
              params: {
                overrides: {
                  // viewBox가 없으면 className으로 크기를 바꿀 때 아이콘이 잘림
                  removeViewBox: false,
                  // className의 text-* 색상을 따르도록 모든 색상을 currentColor로 변환
                  convertColors: { currentColor: true },
                },
              },
            },
            // 여러 아이콘을 함께 써도 SVG 안의 id가 겹치지 않도록 파일 이름을 붙임
            'prefixIds',
          ],
        },
      },
    }),
  ],
  build: {
    sourcemap: sentryAuthToken ? 'hidden' : false,
  },
  resolve: {
    // tsconfig.app.json의 paths(@app, @pages, @features, @entities, @shared)를 그대로 사용
    tsconfigPaths: true,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
