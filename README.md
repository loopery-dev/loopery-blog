# 🔁 루퍼 (Looper) — 자동화 & 검증

> Claude Code & AI 에이전트로 구축하는 자동매매 및 생산성 자동화 일지.
> 별도로 관리하는 개인 Obsidian 위키의 노트를 정리해 Astro + Vercel 기반 블로그로 발행합니다.

## 🛠 Tech Stack

- **Framework:** [Astro](https://astro.build) (Static Site Generation)
- **Deployment:** [Vercel](https://vercel.com) — GitHub `main` 브랜치 push 시 자동 빌드
- **Content Source:** 비공개 Obsidian 위키 (`wiki/concepts`, `wiki/entities`, `wiki/synthesis`) — 이 저장소에는 포함되지 않음
- **Automation:** Claude Code (wiki → 블로그 포스트 변환, git commit/push)

## 📁 Pipeline Architecture

```text
[비공개 Obsidian 위키: wiki/*] ──(Claude Code)──► [src/content/blog/*.md] ──(git push)──► [Vercel 자동 배포]
```

Obsidian 볼트에서 `/publish-blog` 스킬을 실행하면 wiki 노트를 골라 이 저장소의 `src/content/blog/`로 변환·커밋합니다.

## ✅ 발행된 글

`wiki/`의 주제 14개는 서로 겹치는 내용이 많아(같은 벤치마크·아키텍처를 여러 노트가 공유) 노트 단위 1:1이 아니라 **주제 클러스터 단위로 묶어서** 6개 글로 발행했습니다.

| 글 | 묶은 원본 노트 |
|---|---|
| [테슬라 기업 프로필](https://loopery.dev/blog/tesla/) | `entities/Tesla.md` |
| [Tesla Ecosystem and Physical AI](https://loopery.dev/blog/tesla-ecosystem-and-physical-ai/) | `synthesis/Tesla-Ecosystem-and-Physical-AI.md` |
| [왜 자율주행 AI는 '추론'을 시작했나](https://loopery.dev/blog/reasoning-centric-autonomous-driving/) | `synthesis/Reasoning-Centric-Autonomous-Driving.md`, `concepts/VLA-for-Autonomous-Driving.md`, `entities/NVIDIA.md` |
| [Alpamayo-R1 해부](https://loopery.dev/blog/alpamayo-r1-deep-dive/) | `entities/Alpamayo-R1.md`, `entities/Cosmos-Reason.md`, `entities/AlpaSim.md`, `concepts/Chain-of-Causation.md`, `concepts/Flow-Matching-Trajectory-Decoder.md`, `concepts/Reasoning-Action-Consistency-RL.md` |
| [FSD 두뇌를 물려받은 로봇들](https://loopery.dev/blog/fsd-cybercab-optimus-unboxed/) | `concepts/Full-Self-Driving.md`, `entities/Cybercab.md`, `entities/Tesla-Optimus.md`, `concepts/Unboxed-Manufacturing.md` |
| [메가팩, AI 시대 전력망의 숨은 수혜자](https://loopery.dev/blog/megapack-ai-power-grid/) | `entities/Megapack.md` |

`wiki/`의 모든 주제가 현재 발행 완료 상태입니다. 새 노트가 추가되면 다시 `/publish-blog`로 후보를 스캔합니다 — 겹치는 내용이 많다면 이번처럼 클러스터로 묶어서 발행하는 걸 우선 검토합니다.

## ⚡ Quick Start

```sh
npm install
npm run dev       # localhost:4321 에서 로컬 미리보기
npm run build      # ./dist/ 로 프로덕션 빌드
npm run preview    # 빌드 결과 로컬 미리보기
```

## 📝 콘텐츠 규칙 (Frontmatter)

`src/content/blog/*.md` 문서는 아래 스키마(`src/content.config.ts`)를 따릅니다:

```yaml
---
title: "글 제목"
description: "SEO 요약 (2문장 이내)"
pubDate: 2026-09-02
updatedDate: 2026-09-02   # 선택
heroImage: ../../assets/xxx.jpg   # 선택
category: "tech"            # "tech"(기술) | "finance"(재테크), 필수
subcategory: "ai"           # 선택. category의 하위 값만 가능 (아래 표)
tags: ["ClaudeCode", "Obsidian"]
lang: "kr"   # "kr" | "en" — 듀얼 발행용
draft: false
---
```

### 카테고리

카테고리는 2단계다. 값 목록·라벨·아이콘은 `src/categories.ts`에서 관리한다.

| category | subcategory |
|---|---|
| `tech` (기술) | `ai` (AI), `autonomous-driving` (자율주행), `sw-engineering` (SW 엔지니어링) |
| `finance` (재테크) | `stocks` (주식), `real-estate` (부동산), `asset-management` (자산관리) |

- `subcategory`는 생략할 수 있다. 어느 서브카테고리에도 맞지 않는 글은 카테고리 페이지에만 나온다.
- 부모가 다른 조합(예: `tech` + `stocks`)은 빌드가 실패한다.
- 페이지 경로: `/blog/category/<category>/`, `/blog/category/<category>/<subcategory>/` (영어는 앞에 `/en`).
- 예전 1단계 카테고리 URL은 `astro.config.mjs`의 `redirects`와 `public/(en/)blog/category/<구 슬러그>/`의 정적 폴백으로 새 경로에 연결된다.

## 📊 조회수 · 💬 댓글

**조회수** (Upstash Redis 기반 서버리스 카운터, `src/pages/api/views/[slug].ts`)
Vercel 대시보드 → 이 프로젝트 → Storage 탭에서 Upstash Redis(구 Vercel KV)를 연결하면
`KV_REST_API_URL` / `KV_REST_API_TOKEN`이 자동 주입되어 바로 동작한다. 연결 전에는 조회수
뱃지가 자동으로 숨겨진다.

**댓글** (giscus, GitHub Discussions 기반, `src/giscus.config.ts`)
이 저장소가 public이고 Discussions가 켜져 있어야 giscus가 동작한다. repo id/category id는
시크릿이 아니라서 환경변수가 아니라 `src/giscus.config.ts`에 직접 들어있다. 카테고리를 바꾸거나
다른 저장소로 옮기는 등 재설정이 필요하면 [giscus.app](https://giscus.app)에서 새 값을 받아
그 파일만 고치면 된다.

## 🔒 Security Notice

API 키, 계정 정보, 개인 메모, 로컬 파일 경로(사용자명 포함) 등은 절대 여기에 직접 커밋하지 않고
`.env`(gitignore 처리됨) 또는 비공개 Obsidian 위키에만 보관합니다. 조회수·댓글용 시크릿도 위처럼
Vercel 프로젝트의 환경 변수로만 설정합니다.
