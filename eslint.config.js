import js from '@eslint/js'
import prettier from 'eslint-config-prettier'
import boundaries from 'eslint-plugin-boundaries'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig([
  globalIgnores(['dist', 'storybook-static', 'public/mockServiceWorker.js']),
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ['*.{js,ts}'],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    extends: [
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      jsxA11y.flatConfigs.recommended,
    ],
    languageOptions: { globals: globals.browser },
  },
  {
    // 레이어 import 규칙: app → pages → features → entities → shared 방향만 허용
    files: ['src/**/*.{ts,tsx}'],
    // 타입 선언과 테스트 공통 설정은 앱 레이어에 속하지 않으므로 제외
    ignores: ['src/vite-env.d.ts', 'src/test/setup.ts'],
    plugins: { boundaries },
    settings: {
      // @features/* 같은 경로 별칭을 실제 폴더로 해석
      'import/resolver': { typescript: { project: './tsconfig.app.json' } },
      'boundaries/elements': [
        { type: 'app', pattern: 'src/app' },
        { type: 'pages', pattern: 'src/pages/*' },
        { type: 'features', pattern: 'src/features/*' },
        { type: 'entities', pattern: 'src/entities/*' },
        { type: 'shared', pattern: 'src/shared' },
      ],
    },
    rules: {
      // 레이어 폴더 바로 아래처럼 어느 레이어에도 속하지 않는 파일 금지
      'boundaries/no-unknown-files': 'error',
      'boundaries/dependencies': [
        'error',
        {
          // 아래에서 허용하지 않은 import는 모두 금지 (같은 폴더 안의 import는 검사하지 않음)
          default: 'disallow',
          message:
            '{{ from.element.types.[0] }}에서 {{ to.element.types.[0] }}를 import할 수 없어요. app → pages → features → entities → shared 방향으로만 import하고, 같은 레이어의 다른 폴더는 import하지 마세요.',
          policies: [
            {
              from: { element: { type: 'app' } },
              allow: { to: { element: { types: ['pages', 'features', 'entities', 'shared'] } } },
            },
            {
              from: { element: { type: 'pages' } },
              allow: { to: { element: { types: ['features', 'entities', 'shared'] } } },
            },
            {
              from: { element: { type: 'features' } },
              allow: { to: { element: { types: ['entities', 'shared'] } } },
            },
            {
              from: { element: { type: 'entities' } },
              allow: { to: { element: { type: 'shared' } } },
            },
          ],
        },
      ],
    },
  },
  // Prettier와 겹치는 규칙을 끄므로 항상 마지막에 둔다
  prettier,
])
