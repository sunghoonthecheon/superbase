# Graphic Designer Portfolio

Next.js + Payload CMS + Supabase + Vercel 기반 포트폴리오 개발 환경입니다. CMS는 Payload 3으로 전환했으며 Keystatic 경로와 의존성은 제거했습니다. 공개 화면은 이후 시각 디자인을 진행할 기본 화면입니다.

## 시작하기

Node.js 24.22.3 이상(24.x)과 pnpm 11.25.0을 사용합니다.

```sh
pnpm install --frozen-lockfile
# 새 checkout에서만 복사하고 비밀 값을 채우세요. 기존 .env.local을 덮어쓰지 마세요.
cp .env.example .env.local
pnpm dev
```

- 공개 사이트: http://127.0.0.1:3000
- Payload 관리자: http://127.0.0.1:3000/admin
- 검사: `pnpm check`
- 프로덕션 빌드 / 실행: `pnpm build` / `pnpm start`

이 작업 폴더의 `.env.local`에는 CMS 전용 DB 연결과 Payload secret을 설정했습니다. Git에 포함되지 않습니다. DB 설정이 없는 CI/Preview는 기본 소개 화면을 제공하고 CMS API는 비활성화합니다. 실제로 설정된 DB의 연결 실패는 오류로 처리합니다.

## 데이터와 편집

| 구성 | 역할 |
| --- | --- |
| Next.js App Router | 공개 페이지, Payload 관리자 및 REST API |
| Payload CMS | Projects, Media, Users와 Site 소개 관리 |
| Supabase PostgreSQL | 별도 payload 스키마에 콘텐츠·관리자 인증 정보 저장 |
| Supabase Storage | portfolio-media 공개 이미지 버킷 |
| GitHub | 코드와 DB 마이그레이션 이력, CI |
| Vercel | Node.js 서버 및 GitHub 자동 배포 |

Payload의 Projects에서 제목, URL 이름, 연도, 분야, 대표 이미지와 상세 본문을 편집합니다. 초안은 공개 목록·상세·REST API에서 제외됩니다. Publish한 내용은 DB에서 바로 조회하므로 콘텐츠 편집 후 Git 커밋이나 재배포가 필요하지 않습니다.

공개 데이터의 Payload Local API 조회는 `overrideAccess: false`를 사용합니다. 사용자는 관리자용 단일 권한이며, 익명 사용자 등록·콘텐츠 수정은 허용하지 않습니다. 방문자용 회원가입은 없습니다.

## 최초 관리자 계정

1. 로컬 `.env.local`에서 `PAYLOAD_ALLOW_FIRST_USER=true`로 설정합니다.
2. `pnpm dev` 후 `/admin`에서 이메일과 비밀번호를 직접 입력해 첫 계정을 만듭니다.
3. 생성 후 플래그를 `false`로 바꾸고 서버를 재시작합니다.

Production은 이 플래그와 관계없이 첫 계정 생성 API를 차단합니다. Users collection hook에서도 차단하여 다른 API 경로를 통한 우회를 막습니다. 기존 관리자는 `/admin`에서 로그인하여 추가 관리자를 만들 수 있습니다. 이메일 전송은 아직 구성하지 않아 이메일 기반 비밀번호 재설정은 운영 준비 범위에서 별도로 설정해야 합니다.

## Supabase와 마이그레이션

- 프로젝트: https://supabase.com/dashboard/project/xmftoqesrlzihifymjxg
- PostgreSQL 17 / Sydney (`ap-southeast-2`)
- CMS 접속 role: `portfolio_cms` / schema: `payload`
- pooler host: `aws-0-ap-southeast-2.pooler.supabase.com`

기존 postgres 관리자 비밀번호를 변경하지 않고, CMS 스키마의 USAGE/CREATE와 DB CONNECT만 가진 로그인 role을 생성했습니다. 다른 role의 멤버십은 부여하지 않았습니다. Payload 테이블은 이 CMS role이 소유합니다. anon과 authenticated 역할에는 해당 스키마 사용 및 users 테이블 읽기 권한이 없음을 실제 쿼리로 확인했습니다. RLS는 현재 CMS 테이블에서 비활성화되어 있으므로 이 스키마를 Supabase Data API에 노출하거나 anon/authenticated 권한을 추가하지 마세요. 접근 제어는 Payload API에서 수행합니다.

`certs/supabase-root.crt`는 Supabase Dashboard가 제공하는 공개 CA 인증서입니다. DB 클라이언트는 CA와 호스트명을 검증하며 Vercel 함수에도 인증서를 포함합니다. 인증서 만료일은 2031-04-26입니다.

```sh
pnpm cms:types
pnpm cms:importmap
pnpm cms:migrate:create change_name
# 생성된 SQL을 검토한 후 명시적으로 적용
pnpm cms:migrate
```

`DATABASE_URL`은 서버용 transaction pooler(6543), `DATABASE_MIGRATION_URL`은 마이그레이션용 session pooler(5432)입니다. 한 인스턴스의 연결 풀은 최대 2개입니다. 자동 개발 스키마 push는 껐습니다. Payload 마이그레이션은 `src/migrations/`, Supabase 기반 리소스 마이그레이션은 `supabase/migrations/`에서 관리합니다. 역할의 비밀번호는 코드 마이그레이션에 포함하지 않습니다.

Supabase CLI의 로컬 스택(`pnpm db:start`)은 Docker 호환 런타임이 필요합니다. 현재 머신에는 Docker가 없어 해당 컨테이너 스택은 실행하지 않았습니다. 현재 개발은 연결된 원격 DB를 사용합니다. 로컬 DB로 바꿀 때는 별도 자격 증명과 스키마를 준비해야 합니다.

## 이미지

기존 `portfolio-media`는 공개 이미지 전용, 최대 20 MiB, JPEG/PNG/WebP/AVIF/GIF를 허용합니다. 비공개 원본을 업로드하지 마세요.

기본 방법은 Supabase Dashboard → Storage에서 업로드하고 Public URL을 Payload Projects의 **Supabase 공개 이미지 URL**에 입력하는 것입니다. 이 URL이 Media 관계보다 우선합니다.

Payload 관리자에서 직접 업로드하려면 Supabase S3 access key를 발급하고 아래 세 변수를 모두 설정해야 합니다.

```text
S3_ENDPOINT=https://xmftoqesrlzihifymjxg.supabase.co/storage/v1/s3
S3_ACCESS_KEY_ID=
S3_SECRET_ACCESS_KEY=
```

S3 adapter가 준비되면 인증된 관리자만 Media를 생성·수정·삭제할 수 있습니다. Vercel의 서버 요청 한도를 고려해 관리자 업로드는 4 MiB로 제한하며, 큰 이미지는 Dashboard와 URL 입력 방식을 사용합니다. S3 설정이 없을 때는 Media 쓰기를 차단하며 Vercel 로컬 파일시스템에 저장하지 않습니다. S3 자격 증명은 아직 발급하지 않았고 해당 업로드 동작은 미검증입니다.

## 환경변수와 배포

- Vercel 프로젝트: https://vercel.com/sunghoonthecheon/superbase
- 사이트: https://superbase-xi.vercel.app
- GitHub: https://github.com/sunghoonthecheon/superbase
- Node.js 24 / Functions region `syd1`

`DATABASE_URL`과 `PAYLOAD_SECRET`은 서버 전용 비밀 값입니다. Vercel Production에 암호화 저장하며, 운영 DB 자격 증명은 Preview에 제공하지 않습니다. `DATABASE_MIGRATION_URL`은 로컬 마이그레이션에만 사용합니다. `PAYLOAD_PUBLIC_SERVER_URL`은 실제 관리자 도메인과 일치시켜야 CSRF 검증과 로그인 동작이 맞습니다. `NEXT_PUBLIC_` 변수에는 비밀 값을 넣지 마세요.

GitHub 저장소 접근과 Vercel Git 연결을 완료했습니다. 사용자가 Payload 운영 DB 연결과 환경변수 등록을 승인했으며, 검증된 Payload 전환 코드를 main에 반영하고 배포합니다. 관리자 계정 생성이 완료되어 로컬 초기 생성 허용 플래그는 false로 닫았습니다.

CI는 DB 비밀 값 없이 lint, 타입 검사, 접근 제어 테스트와 빌드를 실행합니다. 스키마 변경은 빌드 도중 자동 실행하지 않고 `cms:migrate`로 별도 적용합니다. 따라서 운영 마이그레이션을 먼저 검토·적용한 뒤 배포하세요.

현재 실행 환경의 Turbopack 내부 포트 제한 때문에 개발·빌드는 Webpack을 사용합니다. 에이전트 번들 Node에서 SWC 서명 오류가 발생하면 표준 Node.js 24 실행 경로를 사용하세요.

공식 문서: [Payload 설치](https://payloadcms.com/docs/getting-started/installation), [Postgres adapter](https://payloadcms.com/docs/database/postgres), [Storage adapters](https://payloadcms.com/docs/upload/storage-adapters), [Supabase DB 연결](https://supabase.com/docs/guides/database/connecting-to-postgres).
