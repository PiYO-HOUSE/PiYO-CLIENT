import { useState } from 'react'

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { TextArea } from '@shared/components/text-area/text-area'

interface OpinionTextAreaProps {
  maxLength?: number
}

// TextArea는 값을 직접 저장하지 않으므로, 실제 화면처럼 값을 저장하는 컴포넌트로 감싸서 테스트
const OpinionTextArea = (props: OpinionTextAreaProps) => {
  const [opinion, setOpinion] = useState('')

  return (
    <TextArea
      {...props}
      aria-label="의견"
      value={opinion}
      onChange={(event) => setOpinion(event.target.value)}
    />
  )
}

describe('텍스트 영역', () => {
  it('여러 줄을 입력하면 값과 글자 수가 바뀐다', async () => {
    const user = userEvent.setup()
    render(<OpinionTextArea maxLength={500} />)

    expect(screen.getByText('0 / 500자')).toBeInTheDocument()

    await user.type(screen.getByRole('textbox', { name: '의견' }), '좋아요{Enter}또 쓸게요')

    expect(screen.getByRole('textbox')).toHaveValue('좋아요\n또 쓸게요')
    expect(screen.getByText('9 / 500자')).toBeInTheDocument()
  })

  it('최대 글자 수를 넘겨서 입력할 수 없다', async () => {
    const user = userEvent.setup()
    render(<OpinionTextArea maxLength={5} />)

    await user.type(screen.getByRole('textbox'), '일이삼사오육')

    expect(screen.getByRole('textbox')).toHaveValue('일이삼사오')
    expect(screen.getByText('5 / 5자')).toBeInTheDocument()
  })

  it('maxLength가 없으면 글자 수를 보여 주지 않는다', () => {
    render(<OpinionTextArea />)

    expect(screen.queryByText(/자$/)).not.toBeInTheDocument()
  })

  it('글자 수를 눌러도 텍스트 영역에 포커스된다', async () => {
    const user = userEvent.setup()
    render(<OpinionTextArea maxLength={500} />)

    await user.click(screen.getByText('0 / 500자'))

    expect(screen.getByRole('textbox')).toHaveFocus()
  })
})
