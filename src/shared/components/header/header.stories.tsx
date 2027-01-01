// header 컴포넌트 스토리
import preview from '#.storybook/preview'

import { Header } from '@shared/components/header/header'
import { LogoHeader } from '@shared/components/header/logo-header'
import { StepButton } from '@shared/components/header/step-button'

const meta = preview.meta({
  component: Header,
  args: { title: '가이드', onBackClick: () => {} },
})

export const Default = meta.story()

export const WithStepButton = meta.story({
  args: { title: '가입', stepButton: <StepButton label="단계 이동" onClick={() => {}} /> },
})

// 제목이 길면 단계 버튼을 밀지 않고 말줄임표로 표시
export const LongTitle = meta.story({
  args: {
    title: '아주 길어서 한 줄에 다 들어가지 않는 제목',
    stepButton: <StepButton label="1 / 4단계" onClick={() => {}} />,
  },
  render: (args) => (
    <div className="w-80">
      <Header {...args} />
    </div>
  ),
})

// 로고가 확정되기 전이라 빈 영역만 표시됨
export const Logo = meta.story({
  render: () => <LogoHeader />,
})
