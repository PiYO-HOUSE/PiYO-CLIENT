# PiYO-CLIENT

SOPT 39기 앱잼 피요 웹

## 시작하기

```bash
nvm use        # Node 24 (.nvmrc)
corepack enable
pnpm install
cp .env.example .env
pnpm dev
pnpm storybook # 컴포넌트 확인 (http://localhost:6006)
```

## 기술 스택

React 19 · Vite · TypeScript · React Router · pnpm

## 폴더 구조 (FSD 라이트)

```
src/
├── app/        # 앱 진입점, 라우터, 레이아웃, 전역 스타일, Provider
├── pages/      # 라우트 하나당 폴더 하나 (페이지 조립)
├── features/   # 사용자 행동 단위 기능 (예: 덕메 초대, 일정 추가)
├── entities/   # 도메인 데이터 (예: concert, user) 타입·API·UI
└── shared/     # 도메인과 무관한 공용 코드 (컴포넌트, 훅, 유틸, API 클라이언트)
```

- import는 위에서 아래로만: `app → pages → features → entities → shared`
- 같은 레이어끼리는 서로 import하지 않아요 (예: `features/a` → `features/b` ❌)
- 경로 별칭: `@app/*`, `@pages/*`, `@features/*`, `@entities/*`, `@shared/*`
- 파일·폴더 이름은 kebab-case (예: `concert-detail-page.tsx`)

## 라우트

| 경로                   | 화면               | 레이아웃 |
| ---------------------- | ------------------ | -------- |
| `/`                    | 홈                 | 탭바     |
| `/calendar`            | 캘린더             | 탭바     |
| `/guide`               | 가이드             | 기본     |
| `/guide/start`         | 가이드 시작        | 없음     |
| `/guide/nickname`      | 닉네임 입력        | 없음     |
| `/guide/session`       | 공연과 회차 선택   | 기본     |
| `/guide/signup`        | 가입 가이드        | 기본     |
| `/guide/apply`         | 응모 가이드        | 기본     |
| `/guide/result`        | 당락 확인          | 기본     |
| `/guide/lose`          | 낙첨 안내          | 없음     |
| `/guide/ticket/mobile` | 모바일 티켓 가이드 | 기본     |
| `/guide/ticket/store`  | 편의점 티켓 가이드 | 기본     |
| `/guide/survey`        | 만족도 조사        | 없음     |
| `/guide/share`         | 공유               | 없음     |
| `/dmate`               | 덕메               | 탭바     |
| `/my`                  | 마이               | 탭바     |
| `/concerts/:concertId` | 공연 상세          | 기본     |
| `/login`               | 로그인             | 없음     |
| `/auth/kakao/callback` | 카카오 콜백        | 없음     |
| `/onboarding`          | 온보딩             | 없음     |
| `/invite/:code`        | 초대 수락          | 없음     |
| `/dmate/invite`        | 덕메 초대          | 기본     |
| `*`                    | 404                | 없음     |

경로는 `src/shared/constants/path.ts`의 `ROUTE_PATH`로만 사용해요.

기본 레이아웃은 뒤로가기 헤더를 표시해요. 가이드 경로는 `src/app/router/guide-routes.tsx`에서 기본 레이아웃을 사용하는 `GUIDE_DETAIL_ROUTES`와 페이지에서 헤더를 구성하는 `GUIDE_STANDALONE_ROUTES`로 나눠 관리해요.

## 아이콘

SVG 파일을 `src/shared/assets/icons`에 kebab-case로 추가하고(예: `arrow-left.svg`), 경로 뒤에 `?react`를 붙여 컴포넌트로 불러와요.

```tsx
import HeartIcon from '@shared/assets/icons/heart.svg?react'
```

```tsx
<HeartIcon className="size-6 text-red-500" />
```

- 색상은 `text-*`, 크기는 `size-*`로 바꿔요. 크기를 지정하지 않으면 원본 크기로 보여요.
- `?react`로 불러오면 모든 색이 한 가지 색으로 바뀌어요. 로고처럼 여러 색을 쓰는 SVG는 `?react` 없이 불러와 `<img>`로 사용해요.
- `mask`가 들어 있거나 `fill`, `stroke` 색상이 지정되지 않은 SVG는 색이 제대로 안 바뀔 수 있어요. 추가한 뒤 화면에서 확인해 주세요.

## Git 컨벤션

- 기본 브랜치 `dev`, 배포 브랜치 `main`
- 브랜치명 `타입/작업명/#이슈번호` (예: `feat/login-page/#12`)
- 커밋 메시지 `타입: 제목` (예: `feat: 로그인 페이지 UI 구현`)
- 이슈와 PR 제목 `[Feat] 로그인 페이지 UI 구현`
- PR 본문에 `closes #12`를 작성합니다.
- 작업 브랜치 → `dev`는 Rebase merge, `dev` → `main`은 Merge commit으로 병합합니다.
- PR 승인 2명 필수. 작은 기능 단위로 나눠 개발합니다.

타입: `feat`, `fix`, `docs`, `refactor`, `test`, `deploy`, `chore`, `init`, `style`, `design`.

| 타입       | 설명                                 |
| ---------- | ------------------------------------ |
| `feat`     | 새로운 기능 추가                     |
| `fix`      | 버그 수정                            |
| `docs`     | 문서 수정                            |
| `refactor` | 동작 변경 없는 코드 구조 개선        |
| `test`     | 테스트 추가·수정                     |
| `deploy`   | 배포 관련 설정                       |
| `chore`    | 빌드·패키지·설정 등 기타 작업        |
| `init`     | 프로젝트 초기 세팅                   |
| `style`    | 포맷팅, 세미콜론 등 코드 스타일 변경 |
| `design`   | UI·CSS 스타일 변경                   |

## 팀원

|                 기훈                 |                     예빈                     |                       종현                       |                      희진                      |
| :----------------------------------: | :------------------------------------------: | :----------------------------------------------: | :--------------------------------------------: |
| [@a1rhun](https://github.com/a1rhun) | [@YeBeenChoi](https://github.com/YeBeenChoi) | [@KimJongHyun2](https://github.com/KimJongHyun2) | [@huijeanjang](https://github.com/huijeanjang) |
