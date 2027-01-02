import { useState } from 'react'
import type { ReactNode } from 'react'

import preview from '#.storybook/preview'

import { BottomSheet } from '@shared/components/bottom-sheet/bottom-sheet'

interface BottomSheetExampleProps {
  title: string
  children: ReactNode
}

// 버튼을 눌러 여닫는 예시. 실제 화면에서는 useState 대신 useBottomSheet를 사용
const BottomSheetExample = ({ title, children }: BottomSheetExampleProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        className="rounded-sm bg-gray-200 px-4 py-2 text-body-14-m"
        onClick={() => setIsOpen(true)}
      >
        바텀시트 열기
      </button>
      <BottomSheet isOpen={isOpen} title={title} onClose={() => setIsOpen(false)}>
        {children}
      </BottomSheet>
    </>
  )
}

const meta = preview.meta({
  component: BottomSheet,
  args: { isOpen: false, title: '단계 선택', onClose: () => {}, children: '시트 내용' },
  argTypes: { isOpen: { control: false }, onClose: { control: false } },
  render: ({ title, children }) => (
    <BottomSheetExample title={title}>{children}</BottomSheetExample>
  ),
})

export const Default = meta.story()

// 내용이 화면보다 길면 시트 안에서 스크롤
export const LongContent = meta.story({
  args: {
    title: '개인정보 수집 안내',
    children: (
      <p className="whitespace-pre-line">{'긴 내용을 확인하는 문장입니다.\n'.repeat(60)}</p>
    ),
  },
})
