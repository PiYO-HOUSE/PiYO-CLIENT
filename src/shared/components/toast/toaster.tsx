import { Toast } from '@shared/components/toast/toast'
import { useCurrentToast } from '@shared/components/toast/toast-store'

// 평소 : 화면 하단에 배치, data-cta-area 존재 : CTA 영역 바로 위에 표시
export const Toaster = () => {
  const toast = useCurrentToast()

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-0 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-50 flex justify-center px-5 in-[body:has([data-cta-area])]:bottom-cta-area"
    >
      {toast && (
        <div key={toast.id} className="animate-toast">
          <Toast message={toast.message} />
        </div>
      )}
    </div>
  )
}
