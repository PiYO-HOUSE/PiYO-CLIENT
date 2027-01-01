import { useSyncExternalStore } from 'react'

interface ToastItem {
  id: number
  message: string
}

const TOAST_DURATION = 2500

let currentToast: ToastItem | null = null
let nextId = 0
let closeTimer: ReturnType<typeof setTimeout> | undefined

const listeners = new Set<() => void>()

const setCurrentToast = (toast: ToastItem | null) => {
  currentToast = toast
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const getCurrentToast = () => currentToast

/** 화면 하단에 토스트를 표시 (떠 있는 중에 다시 호출하면 새 문구로 교체) **/
export const showToast = (message: string) => {
  clearTimeout(closeTimer)
  setCurrentToast({ id: nextId++, message })
  closeTimer = setTimeout(() => setCurrentToast(null), TOAST_DURATION)
}

export const useCurrentToast = () => useSyncExternalStore(subscribe, getCurrentToast)
