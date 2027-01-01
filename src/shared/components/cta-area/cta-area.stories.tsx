import preview from '#.storybook/preview'

import { CtaButton } from '@shared/components/cta-button/cta-button'
import { showToast } from '@shared/components/toast/toast-store'
import { Toaster } from '@shared/components/toast/toaster'

import { CtaArea } from './cta-area'

const meta = preview.meta({
  title: 'shared/components/CtaArea',
  component: CtaArea,
  parameters: {
    layout: 'fullscreen',
  },
})

export const SingleButton = meta.story({
  render: () => (
    <div className="min-h-dvh pb-cta-area">
      <p className="p-5">버튼 한 개</p>

      <CtaArea>
        <CtaButton>가입 완료</CtaButton>
      </CtaArea>
    </div>
  ),
})

export const TwoButtons = meta.story({
  render: () => (
    <div className="min-h-dvh pb-cta-area">
      <p className="p-5">버튼 두 개</p>

      <CtaArea>
        <CtaButton variant="neutral">낙첨</CtaButton>
        <CtaButton>당첨</CtaButton>
      </CtaArea>
    </div>
  ),
})

export const LongContent = meta.story({
  render: () => (
    <div className="min-h-dvh pb-cta-area">
      {Array.from({ length: 30 }, (_, index) => (
        <p key={index} className="p-5">
          가이드 내용 {index + 1}
        </p>
      ))}

      <CtaArea>
        <CtaButton>다음</CtaButton>
      </CtaArea>
    </div>
  ),
})

export const WithToast = meta.story({
  render: () => (
    <div className="min-h-dvh pb-cta-area">
      <p className="p-5">버튼을 누르면 CTA 영역 위에 토스트가 나타나요.</p>

      <CtaArea>
        <CtaButton onClick={() => showToast('지금은 가이드만 볼 수 있어요.')}>
          토스트 확인
        </CtaButton>
      </CtaArea>

      <Toaster />
    </div>
  ),
})
