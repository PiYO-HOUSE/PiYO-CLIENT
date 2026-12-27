import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook/react-vite'

import '@app/styles/global.css'

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  // 모든 컴포넌트의 문서 페이지를 자동으로 생성
  tags: ['autodocs'],
})
