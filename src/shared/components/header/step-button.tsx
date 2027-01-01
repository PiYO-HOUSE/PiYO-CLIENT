// header에 삽입되는 step button 컴포넌트
import ListIcon from '@shared/assets/icons/list.svg?react'

interface StepButtonProps {
  label: string
  onClick: () => void
}

export const StepButton = ({ label, onClick }: StepButtonProps) => {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className="flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-brand-linear py-2 pr-3 pl-4 text-body-16-sb text-text-on-fill transition-[filter] duration-300 ease-in-out hover:brightness-92"
      onClick={onClick}
    >
      {label}
      <ListIcon aria-hidden />
    </button>
  )
}
