# Portfolio Environment Implementation Plan

**Goal:** 그래픽 디자이너 포트폴리오를 개발할 수 있는 Next.js + Supabase + Vercel + Keystatic 기반을 구성한다.

**Architecture:** Next.js App Router가 공개 페이지와 Keystatic 편집 화면을 제공한다. 프로젝트와 소개 콘텐츠는 Keystatic/Git에 보관하고, Supabase는 공개 미디어 저장소에 사용한다. Vercel은 GitHub 변경을 배포한다.

**Tech Stack:** Node.js 24, pnpm, Next.js, React, TypeScript, Tailwind CSS, Keystatic, Supabase SDK/CLI, Vercel CLI.

## Scope and decisions

- 사용자가 지정한 네 가지 서비스를 유지하며 개발 환경과 인프라 준비에 집중한다.
- 기존 작업이 없는 빈 폴더이므로 이 경로에 프로젝트를 생성한다.
- Keystatic은 개발 중 local storage, 원격 환경에서는 설정 완료 후 GitHub storage를 사용한다.
- 원격 환경에서 local storage 편집 API를 제공하지 않는다.
- Supabase 설정 없이 공개 페이지와 CMS 로컬 편집이 실행되어야 한다.
- 프로젝트 본문과 소형 이미지는 Git, 대용량 공개 미디어는 Supabase Storage에 저장한다. Keystatic 기본 업로더가 Supabase에 직접 업로드하는 구조는 아니다.
- 공개 미디어 버킷에는 익명 또는 일반 authenticated 사용자의 쓰기 권한을 추가하지 않는다. 초기 업로드는 Supabase Dashboard에서 수행한다.
- UI 디자인, 방문자 인증, 문의 데이터, 분석 도구는 이번 작업 범위 밖이다.
- 원격 리소스는 사용자가 지정한 기존 프로젝트를 사용하며 임의로 새 유료 리소스를 생성하지 않는다.

## Tasks

- [x] 1. 최신 registry 버전과 Keystatic peer dependencies를 확인하고 package.json, lockfile, TypeScript/Next/Tailwind/ESLint 설정을 생성한다.
- [x] 2. Keystatic projects collection과 site singleton, 로컬 샘플 콘텐츠, CMS UI/API 및 최소 공개 렌더링을 구성한다.
- [x] 3. Supabase 연결 helper, 로컬 CLI 설정, 공개 미디어 버킷 마이그레이션을 구성한다.
- [x] 4. Vercel 설정, 환경변수 예시, CI, README와 AGENTS.md를 작성한다.
- [x] 5. 타입 검사, lint, production build 및 로컬 HTTP 검증을 수행한다. 원격 연결은 프로젝트 식별 정보를 확인한 후 진행한다.

## Verification

- `pnpm typecheck`, `pnpm lint`, `pnpm build`: 종료 코드 0.
- 개발 서버의 `/`, `/keystatic`: HTTP 200; 존재하지 않는 프로젝트: HTTP 404.
- 원격 환경에서 GitHub 설정이 없으면 CMS UI/API 차단, 공개 페이지는 정상 렌더링.
- `.env.local`, provider 인증 정보, build artifacts는 Git에서 제외한다.
- Docker가 없는 환경에서는 Supabase 로컬 DB 실행과 SQL 적용 검증 한계를 명시한다.
- Vercel/Supabase 계정 연결과 배포는 실제 성공 응답을 확인한 경우에만 완료로 보고한다.

## Progress

- 사전 확인: 빈 폴더, Git 저장소 없음. Node.js 24.22.3 / pnpm 11.25.0 설치. Docker, Supabase CLI, Vercel CLI, GitHub CLI 없음.
- 원격 프로젝트는 사용자가 제공한 GitHub 저장소 및 Supabase 프로젝트를 사용한다.
- GitHub 저장소와 Supabase 프로젝트를 확인했고 사용자는 Vercel 전용 superbase 프로젝트 생성을 선택했다.
- Supabase 버킷 생성과 Vercel 프로젝트·환경변수 등록 완료. 원격 마이그레이션 버전과 로컬 파일을 일치시켰다.
- 검증 결과: pnpm check 통과, peer dependencies 충돌 없음, 표준 Node + Webpack production build 통과.
- 환경 판단: 앱 번들 Node의 서명 제한으로 표준 런타임을 사용했다. Turbopack CSS worker의 포트 바인딩 제한 때문에 기본 dev/build를 Webpack으로 구성했다.
- 호환성 판단: Keystatic 내부와 동일한 Markdoc 0.4.0, typescript-eslint가 지원하는 TypeScript 6.0.3, Next 플러그인들이 지원하는 ESLint 9.39.5를 고정했다.
- HTTP 확인: 개발 사이트와 CMS UI/API 200, production CMS UI/API 및 비공개 프로젝트 404. Supabase SDK Storage list 성공. REST 루트 메타데이터는 secret key 전용 엔드포인트이므로 공개 키의 401 응답은 정상이다.
- 독립 코드 리뷰에서 중요/치명적 문제 없음.
- Vercel deployment dpl_C4a87e5XPLNonrJqFhBUaiPQiYsg READY: https://superbase-xi.vercel.app. 계정의 배포 보호 설정 유지.
- Vercel Git 연결은 브라우저에서 sunghoonthecheon/superbase로 완료했다. 초기 배포는 로컬 소스를 직접 전달했다.
- 남은 연결: GitHub integration의 contents write 403 및 로컬 Git 인증 부재로 원격 push 미완료. 사용자 Git 로그인 후 git push -u origin main 필요. 원격 GitHub Actions 실행은 따라서 미검증이다.
- 배포 CMS의 GitHub App 생성/인증 값 등록은 아직 수행하지 않았으며 해당 경로는 차단 상태다. Docker가 없어 로컬 Supabase 컨테이너 실행은 검증하지 않았다.
