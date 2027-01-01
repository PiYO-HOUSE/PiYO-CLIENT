import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// global.css의 타이포그래피 토큰(--text-*)과 이름을 맞춰야 함
const TYPOGRAPHY_TOKENS = [
  'title-20-sb',
  'title-18-sb',
  'body-16-sb',
  'body-16-m',
  'body-14-m',
  'body-14-r',
  'caption-13-r',
  'caption-11-r',
]

const mergeTailwindClasses = extendTailwindMerge({
  extend: { theme: { text: TYPOGRAPHY_TOKENS } },
})

// 조건부 클래스를 합치고, 충돌하는 Tailwind 클래스는 뒤에 쓴 것만 남김
export const cn = (...classes: ClassValue[]) => mergeTailwindClasses(clsx(classes))
