import { ROUTE_PATH } from '@shared/constants/path'

// TODO: 디자인이 나오면 교체
export const ErrorPage = () => {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 className="text-xl font-bold">문제가 생겼어요</h1>
      <p>잠시 후 다시 시도해 주세요.</p>
      {/* 새 버전 배포로 이전 파일이 사라진 경우에도 복구되도록 새로고침 */}
      <button
        type="button"
        className="rounded-sm border px-4 py-2"
        onClick={() => window.location.reload()}
      >
        다시 시도
      </button>
      <a href={ROUTE_PATH.HOME} className="underline">
        홈으로 가기
      </a>
    </main>
  )
}
