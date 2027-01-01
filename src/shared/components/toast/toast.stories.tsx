import preview from '#.storybook/preview'

import { Toast } from '@shared/components/toast/toast'
import { showToast } from '@shared/components/toast/toast-store'
import { Toaster } from '@shared/components/toast/toaster'

const meta = preview.meta({
  component: Toast,
})

export const Default = meta.story({
  args: { message: '안녕하세요 이것은 토스트입니다.' },
})

export const LongMessage = meta.story({
  args: { message: '링크를 복사했어요! 친구에게 보내보세요.' },
})

// 사라지지 않는 토스트로 여백과 CTA 영역 위에 붙는 위치를 확인
export const SpacingCheck = meta.story({
  args: { message: '지금은 가이드만 볼 수 있어요.' },
  render: (args) => (
    <div className="flex max-w-sm flex-col items-center">
      <Toast {...args} />
      <div className="flex h-cta-area w-full items-center justify-center bg-gray-200 text-body-14-r">
        CTA 영역
      </div>
    </div>
  ),
})

// 버튼을 누르면 실제 앱처럼 나타났다가 사라지는 토스트
export const Interactive = meta.story({
  args: { message: '링크를 복사했어요! 친구에게 보내보세요.' },
  render: ({ message }) => (
    <div className="min-h-40">
      <button
        type="button"
        className="rounded-sm bg-gray-200 px-4 py-2 text-body-14-m"
        onClick={() => showToast(message)}
      >
        토스트 띄우기
      </button>
      <Toaster />
    </div>
  ),
})
