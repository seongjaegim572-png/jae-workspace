# 모바일 링크로 열기 — 배포 방법 [초안]

> 상태: **초안**. 설정 파일(`wrangler.jsonc`)만 만들었고, 실제 배포는 아직 안 함.

## 확인한 것 (완료)
- 루트 `wrangler.jsonc` + `worker/index.js` = **병원 홈페이지 전용** (`mirae-clinic-site`, `projects/clinic-website/dist`만 올림).
- 여기에 리서치를 섞으면 병원 도메인에 개인 리서치가 뜬다 → **섞지 않는다.**
- 그래서 이 폴더에 **별도 설정** `projects/research-system/wrangler.jsonc` 를 따로 둠 (Worker 이름 `jae-research-archive`, `reports/` 만 올림, 코드 없음).
- 이 저장소는 **공개(public)** 다. `reports/`에 넣은 HTML은 배포 안 해도 GitHub에서 누구나 볼 수 있다.

## 방법 A — 터미널 한 번 (가장 빠름, 계획)
Jae 맥에서:
```bash
cd jae-workspace/projects/research-system
npx wrangler login        # 처음 한 번, 브라우저로 Cloudflare 로그인
npx wrangler deploy       # 이 폴더의 wrangler.jsonc 사용
```
→ `https://jae-research-archive.<내계정>.workers.dev` 주소가 나옴. 폰 홈 화면에 추가.
새 리포트 넣을 때마다 `npx wrangler deploy` 한 번 더.

## 방법 B — GitHub 자동 배포 (계획)
Cloudflare 대시보드 → Workers & Pages → Create → Import a repository → `jae-workspace` 선택
- **Root directory: `projects/research-system`** (꼭 지정. 비우면 병원 사이트 설정을 읽음)
- Deploy command: `npx wrangler deploy`
→ 이후 `reports/`에 커밋·푸시만 하면 자동으로 모바일 링크 갱신.

## 공개 범위 주의
- workers.dev 주소는 링크만 알면 누구나 열림. `index.html`에 `noindex`를 넣어 검색엔진 노출만 막아 둠.
- 남이 보면 안 되는 주제라면: Cloudflare Zero Trust → Access로 내 이메일만 허용 (무료 50명까지). 또는 그 리포트는 저장소에 올리지 말고 폰 파일 앱에만 저장.
- 원래 규칙대로 건강·군·환자 관련 주제는 저장소/배포에 넣지 않는다.

## 배포 버튼은 Jae가 누름
Claude는 설정만 준비. `wrangler login`/`deploy`(계정 연결·게시)는 Jae가 직접.
