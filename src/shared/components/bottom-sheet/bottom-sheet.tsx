// 바텀시트 컴포넌트
// 제목, 닫기 버튼, 배경만 제공하고 내용은 children으로 받는다
// 열림 상태는 useBottomSheet 훅으로 관리
import { useEffect, useId, useRef } from 'react'
import type { MouseEvent, ReactNode, SyntheticEvent } from 'react'
import CloseIcon from '@shared/assets/icons/close.svg?react'

interface BottomSheetProps {
  title: string
  onClose: () => void
  children: ReactNode
  isOpen: boolean
}

export const BottomSheet = ({ title, onClose, children, isOpen }: BottomSheetProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null) // showModal(), close()를 호출할 dialog 태그
  const titleId = useId() // 시트 제목을 aria-labelledby로 연결

  // isOpen에 따라 시트를 열고 닫음
  useEffect(() => {
    const dialog = dialogRef.current
    if (!isOpen || !dialog) return

    dialog.showModal()
    document.body.style.overflow = 'hidden' // showModal()은 뒤쪽 화면 스크롤을 막지 않아 직접 막음

    return () => {
      dialog.close()
      document.body.style.overflow = '' // 닫히면 스크롤을 다시 허용
    }
  }, [isOpen])

  // ESC: 브라우저가 혼자 닫지 않게 막고 onClose로 알림
  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault()
    onClose()
  }

  // 배경 클릭: 시트 안쪽이 아닌 dialog 자체를 눌렀을 때만 닫음
  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    // animate-sheet-up: 열릴 때 0.6초 동안 아래에서 올라옴 (global.css에 등록)
    // motion-reduce: 기기에서 '동작 줄이기'를 켠 사용자에게는 애니메이션 없이 표시
    // 배경 클릭은 마우스 전용이지만, 키보드로는 ESC와 닫기 버튼으로 닫을 수 있어 규칙 예외 처리
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      className="mt-auto w-full max-w-none animate-sheet-up bg-transparent backdrop:bg-background-shadow-strong motion-reduce:animate-none"
    >
      <div className="flex flex-col gap-3 rounded-t-lg bg-background-default px-5 pt-5 pb-7">
        <div className="flex items-center justify-between">
          <h2 id={titleId} className="text-title-20-sb text-text-primary">
            {title}
          </h2>
          <button
            type="button"
            aria-label="닫기"
            onClick={onClose}
            className="flex size-9 cursor-pointer items-center justify-center"
          >
            <CloseIcon aria-hidden className="size-5 text-gray-400" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
