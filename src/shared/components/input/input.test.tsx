import { useState } from 'react'

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Input } from '@shared/components/input/input'

interface NicknameInputProps {
  maxLength?: number
  errorMessage?: string
}

const NicknameInput = (props: NicknameInputProps) => {
  const [nickname, setNickname] = useState('')

  return (
    <Input
      {...props}
      aria-label="닉네임"
      value={nickname}
      onChange={(event) => setNickname(event.target.value)}
    />
  )
}

describe('입력창', () => {
  it('입력하면 값과 글자 수가 바뀐다', async () => {
    const user = userEvent.setup()
    render(<NicknameInput maxLength={6} />)

    expect(screen.getByText('0 / 6자')).toBeInTheDocument()

    await user.type(screen.getByRole('textbox', { name: '닉네임' }), '피요')

    expect(screen.getByRole('textbox')).toHaveValue('피요')
    expect(screen.getByText('2 / 6자')).toBeInTheDocument()
  })

  it('최대 글자 수를 넘겨서 입력할 수 없다', async () => {
    const user = userEvent.setup()
    render(<NicknameInput maxLength={6} />)

    await user.type(screen.getByRole('textbox'), '일이삼사오육칠')

    expect(screen.getByRole('textbox')).toHaveValue('일이삼사오육')
    expect(screen.getByText('6 / 6자')).toBeInTheDocument()
  })

  it('maxLength가 없으면 글자 수를 보여 주지 않는다', () => {
    render(<NicknameInput />)

    expect(screen.queryByText(/자$/)).not.toBeInTheDocument()
  })

  it('글자 수를 눌러도 입력창에 포커스된다', async () => {
    const user = userEvent.setup()
    render(<NicknameInput maxLength={6} />)

    await user.click(screen.getByText('0 / 6자'))

    expect(screen.getByRole('textbox')).toHaveFocus()
  })

  it('errorMessage가 있으면 에러 문구를 보여 주고 입력창과 연결한다', () => {
    render(<NicknameInput errorMessage="2자 이상 입력해주세요" />)

    expect(screen.getByRole('alert')).toHaveTextContent('2자 이상 입력해주세요')
    expect(screen.getByRole('textbox')).toBeInvalid()
    expect(screen.getByRole('textbox')).toHaveAccessibleDescription('2자 이상 입력해주세요')
  })

  it('errorMessage가 없으면 에러로 표시하지 않는다', () => {
    render(<NicknameInput />)

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getByRole('textbox')).toBeValid()
  })
})
import type { ComponentProps } from 'react'

interface TextAreaProps extends Omit<ComponentProps<'textarea'>, 'value' | 'className'> {
  value: string
}

export const TextArea = ({ value, maxLength, ...props }: TextAreaProps) => {
  return (
    <label className="">
      <textarea {...props} value={value} maxLength={maxLength} className="" />
      {maxLength !== undefined && (
        <span aria-hidden className="">
          {value.length} / {maxLength}자
        </span>
      )}
    </label>
  )
}
