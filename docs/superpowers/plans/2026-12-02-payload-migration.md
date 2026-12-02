# Payload CMS 전환 계획

**Goal:** Keystatic을 Payload CMS로 교체하고 기존 Next.js·Supabase·Vercel 프로젝트에 연결한다.

**Architecture:** Next.js route group에 Payload 관리자(`/admin`)와 REST API(`/api`)를 통합한다. 콘텐츠는 Supabase PostgreSQL의 전용 `payload` schema에 저장하고, Payload 자체 사용자 인증을 사용한다. 공개 페이지는 공개된 프로젝트만 읽는다.

## 결정

- 사용자가 CMS를 Payload로 변경하였으므로 Keystatic App 생성·설치는 중단한다.
- Next.js 16.4.6 / Node.js 24.22.3은 Payload 3.94.2 지원 범위다.
- PostgreSQL 전용 role/schema를 사용하여 Supabase public Data API에 CMS 인증 테이블이 노출되지 않게 한다.
- 별도 role의 접속 비밀번호와 PAYLOAD_SECRET은 생성 후 `.env.local` 및 Vercel 암호화 환경변수에만 저장하고 출력하지 않는다. 기존 postgres 비밀번호는 변경하지 않는다.
- 이미지 버킷은 기존 portfolio-media를 재사용한다. 첫 구성에서는 기존 Supabase 공개 이미지 URL을 프로젝트에 입력할 수 있게 하고, S3 업로드 adapter는 자격 증명이 갖춰졌을 때만 활성화한다. Vercel 파일시스템 업로드는 허용하지 않는다.
- 관리자 초기 계정은 사용자가 비밀번호를 직접 지정한다. 초기 계정 생성은 로컬 개발 환경에서만 허용한다.
- 공개 페이지는 DB 설정이 없는 CI에서도 기본 소개 화면을 빌드할 수 있어야 하며, 실제 데이터 연결 오류를 빈 목록으로 숨기지 않는다.
- GitHub에 생성한 Keystatic commit object는 branch에 반영하지 않는다. 최종 Payload 소스를 최초 전체 소스로 게시한다.

## 작업

- [ ] 1. Payload 패키지 설치 및 Keystatic 경로·의존성 제거.
- [ ] 2. Users / Projects / Site / Media 모델, 접근 제어, 관리자·REST 경로, 공개 페이지 연결.
- [ ] 3. Supabase 전용 role/schema 및 실제 pooler 연결 설정, Payload 마이그레이션 적용.
- [ ] 4. 관리자 초기 설정 보호, 환경변수·문서·CI 갱신.
- [ ] 5. 접근 제어 테스트, lint/typecheck/build, HTTP·DB 검증 및 GitHub/Vercel 배포.

## 확인 항목

- 익명 사용자는 공개 프로젝트만 조회하고 사용자 및 draft 데이터는 조회·수정할 수 없다.
- Payload Local API는 공개 데이터 조회 시 `overrideAccess: false`를 사용한다.
- 인증 비밀키와 DB 비밀번호는 추적 파일과 로그에 포함되지 않는다.
- `/keystatic` 경로는 제거되며 `/admin`이 제공된다.
- 이미지 저장소가 설정되지 않은 Vercel 환경은 로컬 파일을 쓰지 않는다.
- DB 스키마 변경은 명시적 마이그레이션으로만 적용한다.
