# Graphic Designer Portfolio

Next.js + Supabase + Vercel + Keystatic 기반의 그래픽 디자이너 포트폴리오 개발 환경입니다. 현재 화면은 개발용 기본 화면이며, 실제 시각 디자인과 작품 콘텐츠는 이후 작업합니다.

## 시작하기

Node.js 24와 package.json의 pnpm 버전을 사용합니다.

```sh
pnpm install --frozen-lockfile
cp .env.example .env.local # .env.local이 이미 있으면 덮어쓰지 마세요.
pnpm dev
```

- 공개 사이트: http://127.0.0.1:3000
- 콘텐츠 편집: http://127.0.0.1:3000/keystatic
- 검사: `pnpm check`
- 프로덕션 빌드 / 실행: `pnpm build` / `pnpm start`

Supabase 키가 없어도 공개 페이지와 로컬 CMS는 실행됩니다. 이 작업 폴더에는 연결된 프로젝트의 publishable key를 `.env.local`에 설정했으며 해당 파일은 Git에서 제외됩니다.

## 구성과 콘텐츠

| 구성 요소 | 역할 |
| --- | --- |
| Next.js App Router + TypeScript | 공개 포트폴리오 및 CMS API |
| Tailwind CSS | 브랜드에 맞춘 컴포넌트 스타일 |
| Keystatic | 디자이너 소개와 프로젝트 편집 |
| GitHub | 코드, 콘텐츠 이력, CI |
| Supabase Storage | 공개용 대용량 이미지 |
| Vercel | GitHub 연동 빌드와 Preview / Production |

`content/site.json`은 소개, `content/projects/*.mdoc`은 프로젝트입니다. CMS에서 이름·요약·연도·분야·이미지·상세 본문을 편집할 수 있습니다. 프로젝트의 **공개**를 선택해야 목록과 상세 페이지에 나타납니다. `getting-started`는 비공개 예제입니다. GitHub 모드로 저장된 콘텐츠는 Git 커밋 후 Vercel 재배포 시 반영됩니다.

소형 이미지는 Keystatic 업로더로 `public/images/projects/`에 저장합니다. 대용량 이미지는 Supabase Dashboard → Storage → `portfolio-media`에 업로드하고, 복사한 Public URL을 CMS의 **Supabase 공개 이미지 URL**에 입력합니다. 이 URL은 Git 이미지보다 우선합니다. Keystatic 기본 업로더가 Supabase에 직접 업로드하지는 않습니다.

## 연결된 인프라

- GitHub: https://github.com/sunghoonthecheon/superbase
- Supabase: https://supabase.com/dashboard/project/xmftoqesrlzihifymjxg
- Supabase API: https://xmftoqesrlzihifymjxg.supabase.co
- Supabase region: Sydney (`ap-southeast-2`), PostgreSQL 17
- Vercel: https://vercel.com/sunghoonthecheon/superbase
- Vercel runtime: Node.js 24, Functions region `syd1`
- 초기 배포: https://superbase-xi.vercel.app (`READY`, 기본 Vercel 배포 보호 유지)

Vercel의 Git 연결은 `sunghoonthecheon/superbase`로 완료했습니다. 첫 배포는 검증된 로컬 소스를 Vercel에 직접 전달하여 생성했습니다. 현재 GitHub 연결이 저장소 쓰기를 403으로 거부하고 로컬 Git 로그인이 없어, 소스는 아직 원격 저장소에 업로드되지 않았습니다. 초기 커밋은 로컬 `main`에 있습니다. GitHub에 로그인된 터미널 또는 Git 클라이언트에서 다음을 실행하면 이후 push부터 자동 배포됩니다.

```sh
git push -u origin main
```

GitHub Actions 워크플로도 이 push 이후 실행됩니다. 배포된 CMS는 GitHub App 인증 설정 전까지 비활성화했습니다.

`portfolio-media` 버킷은 실제 Supabase 프로젝트에 생성했습니다. 최대 20 MiB, JPEG/PNG/WebP/AVIF/GIF를 허용합니다. 공개 이미지 전용이며 원본 비공개 자료를 넣지 마세요. 방문자/일반 로그인 사용자의 업로드·수정·삭제 정책은 없습니다. 초기 업로드는 Dashboard에서 수행합니다. 애플리케이션 테이블과 방문자 인증은 아직 필요하지 않아 만들지 않았습니다.

마이그레이션은 `supabase/migrations/20261202111513_create_portfolio_media.sql`에 보관하며 원격 적용 버전과 일치합니다.

## 로컬 Supabase

Supabase CLI는 devDependency로 설치되어 있습니다. 로컬 스택 실행에는 Docker 호환 컨테이너 런타임이 필요합니다.

```sh
pnpm db:start
pnpm db:status
pnpm db:stop
```

로컬 API를 사용할 때 `.env.local`의 Supabase URL/공개 키를 `db:status`가 보여주는 로컬 값으로 바꾸세요. 원격 프로젝트 사용 시 로컬 DB를 실행할 필요는 없습니다.

```sh
pnpm exec supabase login
pnpm db:link
pnpm db:push # dry-run만 수행
# 검토 후 실제 마이그레이션 반영:
pnpm exec supabase db push
```

`pnpm db:reset`은 로컬 DB를 재생성합니다. `pnpm db:types`는 로컬 DB 타입을 생성합니다. 현재 SDK는 공개 미디어 용도이며, Supabase Auth가 필요해지면 SSR 세션 처리와 접근 정책을 함께 추가하세요.

## Vercel 환경변수

| 변수 | 개발 | Preview / Production |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | 연결된 URL | Vercel에 등록됨 |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | `.env.local` | Vercel에 암호화 등록됨 |
| `NEXT_PUBLIC_SITE_URL` | `http://127.0.0.1:3000` | 최종 도메인 설정 시 등록 |
| `NEXT_PUBLIC_KEYSTATIC_MODE` | `local` | GitHub App 연결 전 `disabled`, 연결 후 `github` |
| `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` | GitHub App 설정 시 | GitHub App slug |
| `KEYSTATIC_GITHUB_CLIENT_ID` | GitHub App 설정 시 | GitHub App client ID |
| `KEYSTATIC_GITHUB_CLIENT_SECRET` | GitHub App 설정 시 | 암호화 환경변수 |
| `KEYSTATIC_SECRET` | GitHub App 설정 시 | 암호화 환경변수 |

`NEXT_PUBLIC_SITE_URL`은 향후 canonical/OG URL에 사용할 자리이며 현재 렌더링에 사용하지 않습니다. Supabase secret/service-role 키는 이 사이트에 필요하지 않습니다. 비밀키에 `NEXT_PUBLIC_` 접두사를 붙이지 마세요.

## 배포 환경의 Keystatic 활성화

로컬 파일 편집은 개발 머신에서만 허용합니다. 배포 환경에서 `local` 모드를 설정하면 CMS UI와 API가 404로 차단됩니다. GitHub 모드도 필수 인증 값이 없으면 차단되며 공개 사이트는 정상 동작합니다.

1. `.env.local`에서 `NEXT_PUBLIC_KEYSTATIC_MODE=github`로 변경한 후 개발 서버를 재시작합니다.
2. `http://127.0.0.1:3000/keystatic`에서 GitHub App 연결 안내에 따라 `sunghoonthecheon/superbase` 저장소에 App을 설치합니다. 로컬 개발에서는 인증 값이 없을 때 초기 설정 화면을 사용할 수 있습니다.
3. 생성된 GitHub App client ID, client secret, Keystatic secret, App slug를 Vercel 환경변수에도 등록합니다. 비밀 값은 암호화 변수로 보관합니다.
4. GitHub App의 callback URL에 `https://<최종도메인>/api/keystatic/github/oauth/callback`을 추가합니다. 자동 Preview 주소마다 callback을 관리하기보다 고정된 CMS 도메인을 권장합니다.
5. Vercel의 `NEXT_PUBLIC_KEYSTATIC_MODE`를 `github`로 변경하고 재배포합니다. 로컬 파일 편집을 계속하려면 로컬 값은 다시 `local`로 바꿉니다.

공식 가이드: [Keystatic Next.js](https://keystatic.com/docs/installation-next-js), [GitHub mode](https://keystatic.com/docs/github-mode), [Supabase Storage](https://supabase.com/docs/guides/storage/buckets/fundamentals), [Vercel Node.js](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).

## CI와 개발 지침

GitHub Actions는 main push 및 PR에서 lint, 타입 검사, CMS 접근 모드 테스트와 프로덕션 빌드를 실행합니다. Vercel 배포는 GitHub 연결을 사용합니다. CI는 Supabase secret이나 DB 쓰기 권한 없이 실행됩니다. 프로젝트 작업 지침은 `AGENTS.md`에 있습니다.

에이전트 번들 Node에서 네이티브 SWC 서명 오류가 발생하면 표준 Node.js 24 실행 경로를 사용하세요. 현재 실행 환경에서 Turbopack의 내부 CSS 작업용 포트 바인딩이 차단되어 개발·빌드 명령은 검증 가능한 Webpack을 사용합니다. 일반 개발 머신에서 Turbopack을 사용하려면 `pnpm exec next dev` / `pnpm exec next build`로 전환할 수 있습니다.
