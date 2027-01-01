import { beforeEach, describe, expect, it, vi } from 'vitest'

// 모듈을 새로 불러와 새로고침한 것처럼 store를 다시 만든다.
const loadStore = async () => {
  vi.resetModules()
  const { useGuideProgressStore } = await import('./guide-progress-store')

  return useGuideProgressStore
}

beforeEach(() => {
  sessionStorage.clear()
  localStorage.clear()
})

describe('가이드 진행 정보 저장', () => {
  it('새로고침해도 저장한 값이 남는다', async () => {
    const store = await loadStore()
    store.getState().registerNickname('experience-1', '종현')
    store.getState().setConcertSessionId('session-1')
    store.getState().setReceiveMethod('mobile')
    store.getState().completeSurvey()

    const reloadedStore = await loadStore()

    expect(reloadedStore.getState()).toMatchObject({
      experienceId: 'experience-1',
      nickname: '종현',
      concertSessionId: 'session-1',
      receiveMethod: 'mobile',
      isSurveySubmitted: true,
    })
  })

  it('새 탭처럼 sessionStorage가 비어 있으면 처음 상태로 시작한다', async () => {
    const store = await loadStore()
    store.getState().registerNickname('experience-1', '종현')
    // 새 탭은 sessionStorage가 비어 있고 localStorage는 공유한다.
    sessionStorage.clear()

    const newTabStore = await loadStore()

    expect(newTabStore.getState()).toMatchObject({ experienceId: null, nickname: null })
  })

  it('수령 방법만 지우고 나머지 값은 남긴다', async () => {
    const store = await loadStore()
    store.getState().registerNickname('experience-1', '종현')
    store.getState().setConcertSessionId('session-1')
    store.getState().setReceiveMethod('convenience')

    store.getState().resetReceiveMethod()

    expect(store.getState()).toMatchObject({
      nickname: '종현',
      concertSessionId: 'session-1',
      receiveMethod: null,
    })
  })

  it('닉네임을 새로 등록하면 전에 고른 값을 초기화한다', async () => {
    const store = await loadStore()
    store.getState().registerNickname('experience-1', '종현')
    store.getState().setConcertSessionId('session-1')
    store.getState().setReceiveMethod('mobile')
    store.getState().completeSurvey()

    store.getState().registerNickname('experience-2', '피요')

    expect(store.getState()).toMatchObject({
      experienceId: 'experience-2',
      nickname: '피요',
      concertSessionId: null,
      receiveMethod: null,
      isSurveySubmitted: false,
    })
  })
})
