// useState로 열림 상태를 관리하면 뒤로가기를 눌렀을 때 시트만 닫히지 않고 이전 화면으로 나간다
// 그래서 navigate로 열림 상태를 방문 기록에 저장하고, useLocation으로 읽는다
import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router'

// sheetName: 시트를 구분하는 이름, 한 화면에 시트가 여러 개면 서로 다르게 짓는다
// 시트에서 다른 화면으로 갈 때는 navigate 대신 moveFromSheet를 사용한다
export const useBottomSheet = (sheetName: string) => {
  const location = useLocation()
  const navigate = useNavigate()
  const isMovingRef = useRef(false) // 빠르게 두 번 눌러도 기록이 한 칸만 움직이게 함

  const isOpen = location.state?.openSheet === sheetName

  // 이동이 끝나면 다시 열고 닫을 수 있게 함
  useEffect(() => {
    isMovingRef.current = false
  }, [location.key])

  // 같은 주소로 방문 기록을 한 칸 추가하면서 시트 이름을 저장
  const openSheet = () => {
    if (isOpen || isMovingRef.current) return

    isMovingRef.current = true
    navigate(
      { pathname: location.pathname, search: location.search, hash: location.hash },
      { state: { ...location.state, openSheet: sheetName }, preventScrollReset: true },
    )
  }

  // 추가했던 기록 한 칸을 되돌아감 (뒤로가기 버튼과 같은 동작)
  const closeSheet = () => {
    if (!isOpen || isMovingRef.current) return

    isMovingRef.current = true
    navigate(-1)
  }

  // 시트 기록을 새 화면으로 바꿔, 돌아왔을 때 시트가 다시 열리지 않게 함
  const moveFromSheet = (path: string) => navigate(path, { replace: true })

  return { isOpen, openSheet, closeSheet, moveFromSheet }
}
