import '@testing-library/jest-dom/vitest'

import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// jsdom은 실제 스크롤을 지원하지 않아 ScrollRestoration의 호출만 대체한다.
vi.stubGlobal('scrollTo', vi.fn())

// jsdom은 dialog를 여닫는 함수를 지원하지 않아 open 값만 바꾸는 함수로 대체한다.
HTMLDialogElement.prototype.showModal = function () {
  this.open = true
}
HTMLDialogElement.prototype.close = function () {
  this.open = false
}

afterEach(() => {
  cleanup()
})
