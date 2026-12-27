import { defineMain } from '@storybook/react-vite/node'

// vite.config.ts를 그대로 사용하므로 경로 별칭(@shared/* 등)을 따로 설정하지 않아도 됨
export default defineMain({
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
})
