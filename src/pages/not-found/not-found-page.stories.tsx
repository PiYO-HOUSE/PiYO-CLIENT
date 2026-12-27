import preview from '#.storybook/preview'

import { NotFoundPage } from '@pages/not-found/not-found-page'

const meta = preview.meta({
  component: NotFoundPage,
})

export const Default = meta.story()
