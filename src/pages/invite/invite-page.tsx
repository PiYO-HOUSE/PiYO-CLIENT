import { useParams } from 'react-router'

export const InvitePage = () => {
  const { code } = useParams()
  return <h1>초대 수락 {code}</h1>
}
