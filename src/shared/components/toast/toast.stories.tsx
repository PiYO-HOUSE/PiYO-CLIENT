import preview from '#.storybook/preview'

import { Toast } from '@shared/components/toast/toast'

const meta = preview.meta({
  component: Toast,
})

export const Default = meta.story({
  args: { message: '안녕하세요 이것은 토스트입니다.' },
})

export const LongMessage = meta.story({
  args: { message: '링크를 복사했어요! 친구에게 보내보세요.' },
})
