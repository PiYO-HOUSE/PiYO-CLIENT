import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import type { ReceiveMethod } from '@shared/types/receive-method'

// 저장하는 값 (null은 아직 입력하거나 고르지 않은 상태)
interface GuideProgress {
  experienceId: string | null
  nickname: string | null
  concertSessionId: string | null // 공연 회차 ID
  receiveMethod: ReceiveMethod | null
  isSurveySubmitted: boolean
}

// 값을 바꾸는 함수
interface GuideProgressActions {
  registerNickname: (experienceId: string, nickname: string) => void
  setConcertSessionId: (concertSessionId: string) => void
  setReceiveMethod: (receiveMethod: ReceiveMethod) => void
  resetReceiveMethod: () => void
  completeSurvey: () => void
}

const INITIAL_PROGRESS: GuideProgress = {
  experienceId: null,
  nickname: null,
  concertSessionId: null,
  receiveMethod: null,
  isSurveySubmitted: false,
}

// 모든 화면에서 같이 쓰는 값 (전역 상태)
// 새로고침하면 유지, 탭을 닫으면 초기화
export const useGuideProgressStore = create<GuideProgress & GuideProgressActions>()(
  persist(
    (set) => ({
      ...INITIAL_PROGRESS,
      // 닉네임을 새로 등록하면 전에 고른 값은 초기화
      registerNickname: (experienceId, nickname) =>
        set({ ...INITIAL_PROGRESS, experienceId, nickname }),
      setConcertSessionId: (concertSessionId) => set({ concertSessionId }),
      setReceiveMethod: (receiveMethod) => set({ receiveMethod }),
      resetReceiveMethod: () => set({ receiveMethod: null }),
      completeSurvey: () => set({ isSurveySubmitted: true }),
    }),
    {
      name: 'guide-progress',
      // localStorage는 탭을 닫아도 남아서 sessionStorage 사용
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
)
