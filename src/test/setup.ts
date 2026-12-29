import '@testing-library/jest-dom/vitest'

import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// jsdom은 실제 스크롤을 지원하지 않아 ScrollRestoration의 호출만 대체한다.
vi.stubGlobal('scrollTo', vi.fn())

afterEach(() => {
  cleanup()
})
