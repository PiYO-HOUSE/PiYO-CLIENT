import preview from '#.storybook/preview'

import { ErrorPage } from '@pages/error/error-page'

const meta = preview.meta({
  component: ErrorPage,
})

export const Default = meta.story()
