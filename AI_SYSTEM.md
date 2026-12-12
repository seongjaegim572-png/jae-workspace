# AI 시스템 — 여러 AI를 한 루프로 묶는 규칙서

> 이 문서는 `CLAUDE.md`·`AGENTS.md`와 함께 읽는다.
> **규칙의 원본은 `CLAUDE.md`**이고, 이 문서는 "어떤 AI가 무슨 일을 맡고, 결과를 어떻게 넘기는지"만 정한다.
> 둘이 부딪히면 `CLAUDE.md`가 이긴다.
>
> 이 저장소는 공개 저장소다. 비밀번호·API 키, 환자 정보, 건강 정보, 군 관련 세부 정보(부대·업무·위치)는
> 어떤 AI가 만든 결과라도 여기에 쓰지 않는다.
>
> 마지막 업데이트: 2026-12-12

---

## 0. 세 줄 요약

1. **맥락은 한 곳에만** — GitHub `jae-workspace`(main) + Google Drive + Apple 캘린더/리마인더.
2. **한 일은 한 AI만** — 같은 일을 두 AI에게 동시에 시키지 않는다(일부러 두 번째 의견을 낼 때만 예외).
3. **결과는 저장소로** — 모든 결과는 파일 경로나 링크로 돌아오고, `notes/agents/log.md`에 한 줄 남긴다.

```
AI_SYSTEM.md + CLAUDE.md + notes/agents/context.md      ← 규칙과 맥락
   ↓
Pickle · Claude Duet · Claude · Claude Code · ChatGPT/Codex · Muse · Gemini
   ↓ 결과
GitHub main · Google Drive · Apple 캘린더/리마인더
```

---

## 1. 원본은 어디에 두나 (Single Source of Truth)

| 무엇 | 어디 | 읽는 AI | 쓰는 AI |
|---|---|---|---|
| 규칙·맥락·결과물·기록 | GitHub `seongjaegim572-png/jae-workspace` **`main`** | 전부 | Claude Code(직접), 나머지는 Claude Code를 통해 |
| 팩트 시트·공유 문서·초안 | Google Drive | Pickle, Claude Duet, Claude | 같은 링크로 공유 |
| 일정·할 일 | Apple 캘린더·리마인더 | Pickle(읽기·쓰기), Claude Code(읽기) | Pickle |

원칙

- **저장소에 없으면 없었던 일이다.** 대화에서 정한 것도 파일로 남겨야 다음 AI가 안다.
- **AI는 `main`만 읽는다.** 작업은 브랜치에서 하고, 확인되면 `main`에 합친다.
  (`claude/*` 브랜치에 푸시하면 GitHub Action이 자동으로 `main`에 합친다 — `notes/auto-sync.md`)
- Drive에만 있는 자료는 저장소에서 **링크로 가리킨다.** 복사본을 두 개 만들지 않는다.
- 캘린더·리마인더는 "언제"만 담당한다. 이유·맥락은 저장소에 적는다.

---

## 2. 역할 분담표 (Routing Table)

**표에서 첫 번째 담당에게 맡긴다.** 그 담당이 할 수 없을 때만 "주의" 칸을 보고 다른 담당으로 넘긴다. 정해진 대체가 없으면 Claude Code에 넘긴다.

| 일 유형 | 담당 | 맡기는 일 | 하지 않는 일 / 주의 |
|---|---|---|---|
| **한국 실행** | **Pickle** | 한국어 전화 발신(관공서 상담, 병원·숙소·매장·학교 행정실 예약·문의), 한국 사이트 인증·조회(정부24·고용24·코버스), 24시간 메일 감시·일정 알림, 아이폰 캘린더/리마인더, 가족·개인 생활 실무 | Jae 승인 없는 전화·결제·취소, 게시·DM·리뷰, 건강·금융·군 세부 정보 전달 |
| **업무 코디네이터** | **Claude Duet** (유료) | Claude 프로젝트·Claude Code와 연결된 진행 관리, 아침 업무 브리핑, 문서·슬라이드·프로토타입 1차 초안, 해외 웹 리서치 | 저장소에 직접 커밋(안 되면 Claude Code에 넘김), 한국 전화·인증 |
| **전략·글** | **Claude** (유료) | 전략 정리, 에세이 구조·피드백, 긴 글 다듬기 — **팩트 시트 기반으로만** | 팩트 시트 없이 사실을 만들기, 실행(제출·연락) |
| **코드·저장소** | **Claude Code** (유료) | `jae-workspace` 구조·구현, `worker/`·Cloudflare 배포, 커밋·`main` 머지, 결과 기록 | 게시·결제·대외 연락 |
| **아이디어·반론** | **ChatGPT** (유료) | 아이디어 발산, 반론·크로스체크, 초안 비교, 이미지 생성 | 같은 일을 Claude와 동시에(아래 "일부러 두 번째 의견"일 때만), 저장소 직접 수정 |
| **테스트·검증** | **Codex** (유료) | 테스트·검증 스크립트(`validate_report.py`), PR 정리, 리팩토링, 코드 리뷰 | 설계를 혼자 바꾸기, `main` 직접 푸시 |
| **인스타·해외 감시** | **Meta Muse** (무료) | 인스타 워크플로(병원·82 Jae 계정 보조), 해외 사이트·가격 모니터링, 유료 한도 아낄 때 서브 | 한국 전화·인증, 개인정보가 걸린 계정 작업, 게시 |
| **딥리서치 원자료** | **Gemini** (무료) | 유튜브 대본 30개 기반 딥리서치 → HTML 원페이지 리포트 | 최종 판단·실행(리포트 생산까지만) |

### 고르는 법

1. 위 표에서 그 일에 해당하는 줄을 찾아 **첫 번째 담당**에게 맡긴다.
2. 표에 없는 일이면 **Claude Code**가 판단해서 라우팅하고, 무엇을 누구에게 줬는지 `notes/agents/log.md`에 적는다.
3. 애매하면 "이 일이 **한국에서 실제로 실행**되는가?"만 본다. 그렇다면 **Pickle**.

### 일부러 두 번째 의견을 낼 때 (유일한 중복 허용)

- 결정이 큰 경우(편입 에세이 방향, 병원 홈페이지 구조, 큰 구매)만 같은 질문을 두 AI에 준다.
- 이때는 `log.md`에 **`중복: 두 번째 의견`**이라고 표시한다. 표시 없는 중복은 금지.
- 두 답이 갈리면 Jae에게 **차이 2~3줄 + 추천 1개**로 보여준다. 합의된 척하지 않는다.

---

## 3. 핵심 루프 3개

각 루프는 "누가 시작하고, 무엇이 파일로 남고, 어디서 끊기는지"까지가 한 세트다.

### 루프 1 — 리서치 루프 (원자료 → 검증 → 행동)

```
Gemini: HTML 리포트 (출처 링크 포함)
   ↓
GitHub: projects/<주제>/research/YYYY-MM-DD-<주제>.html 로 커밋
   ↓
Codex: validate_report.py 검증 (실패 → Gemini로 반환)
   ↓
Claude Duet: Jae가 할 일 3개 이하 추출 → log.md · 프로젝트 README
   ↓
Pickle: 전화·예약·한국 사이트 실행 (승인 후)
```

1. **Gemini**: 주제와 유튜브 링크 30개를 주고 HTML 원페이지 리포트를 받는다.
   - 리포트에는 반드시 **출처 링크와 영상 제목**이 들어가야 한다. 없으면 다시 받는다.
2. **Claude Code**: 리포트를 `projects/<주제>/research/YYYY-MM-DD-<주제>.html`로 커밋한다.
   - 같은 폴더 `README.md`에 "무엇을 조사했고 다음 할 일" 3줄을 적는다.
3. **Codex**: `validate_report.py`로 형식·출처 누락을 검사한다. 실패하면 원인만 적어 돌려준다.
4. **Claude Duet**: 통과한 리포트에서 **Jae가 할 일 3개 이하**를 뽑아 `notes/agents/log.md`와 프로젝트 README에 남긴다.
5. **Pickle**: 그중 전화·예약·한국 사이트가 필요한 것만 실행한다(승인 규칙은 `CLAUDE.md`).

- 끊기는 곳: 3번에서 검증이 실패하면 1번으로 돌아간다. 4번에서 액션이 없으면 "할 일 없음"으로 닫는다.

### 루프 2 — 개발 루프 (설계 → 검증 → main)

```
Claude Code(설계·구현) → Codex(테스트·PR 리뷰) → GitHub main → project-hub 갱신
```

1. **Claude Code**: `projects/<이름>/README.md`에 목표와 다음 할 일을 먼저 적고 시작한다.
2. **Codex**: 테스트·검증 스크립트를 돌리고 PR에서 리뷰한다. 고칠 것은 목록으로만 돌려준다.
3. **Claude Code**: 리뷰 반영 후 `main`에 합치고 `projects/project-hub/README.md`를 갱신한다.
4. 사람이 확인해야 하는 것(배포 도메인, 결제, 계정 설정)은 **Jae가 직접** 한다.

- 규칙: `main`에 들어가는 코드는 최소 한 번 다른 AI(Codex)의 검증을 거친다. 혼자 만들고 혼자 합치지 않는다.

### 루프 3 — 생활·편입 루프 (감시 → 판단 → 실행)

```
Pickle(메일·일정 감시) ↔ Claude(에세이 피드백) ↔ Google Drive(팩트 시트·초안)
        │
        └→ 한국 서류·전화·예약 실행 (승인 후)
```

1. **Pickle**: 학교·기관·행정 메일을 감시하고, 마감이 걸린 것만 바로 알린다. 원문은 Drive/저장소 링크로 남긴다.
2. **Claude**: `projects/transfer-apps/`의 팩트 시트만 근거로 에세이 구조·피드백을 준다.
   - 팩트 시트에 없는 경험을 지어내면 안 된다. 모르면 "unknown"으로 남기고 Jae에게 묻는다.
3. **Jae**: 제출·결제·서명은 직접 한다. AI는 초안과 체크리스트까지만.
4. **Pickle**: 발급·예약이 필요한 서류는 승인 후 처리하고, 처리 결과를 `projects/transfer-apps/`에 적는다.

---

## 4. 지키는 규칙 (Guardrails)

1. **중복 실행 금지** — 같은 일을 두 AI에게 동시에 시키지 않는다. 예외는 위의 "두 번째 의견"뿐이고, 그때도 표시한다.
2. **한국 실무는 Pickle 전담** — 한국어 전화, 간편인증, 한국 공공·예매 사이트는 다른 AI에 넘기지 않는다.
3. **유료 한도 아끼기** — Claude·Claude Code·Duet은 **같은 사용량 한도를 나눠 쓴다.**
   - 반복 웹 감시, 가격 체크, 인스타 확인 → **Meta Muse**
   - 유튜브 대본 리서치 → **Gemini**
   - Claude 한도는 **Claude Code(코드·저장소) + 핵심 문서**에만 쓴다.
4. **인수인계는 링크·경로로** — 다른 AI 결과를 붙여넣지 말고 `jae-workspace` 경로나 Drive 링크만 준다.
5. **실행은 Jae가** — 게시, 지원서 제출, 결제, 다른 사람에게 연락은 AI가 하지 않는다.
   (Pickle의 전화·예약은 Jae가 그 자리에서 승인한 건만 예외 — `CLAUDE.md`·`notes/pickle-profile.md`)
6. **민감정보 금지** — 비밀번호·API 키, 환자 정보, 건강 정보, 군 세부 정보는 어떤 AI에도 넣지 않고 저장소에도 쓰지 않는다.
7. **AI의 말을 사실로 옮기지 않기** — 한 AI가 "확인했다"고 해도, 숫자·날짜·금액은 원문 링크가 있을 때만 확정으로 적는다.
8. **초안/계획/완료 구분** — 세 단어를 섞어 쓰지 않는다. 실제로 끝났는지, 문의만 했는지 분명히 적는다.

### 일을 주기 전 3초 체크

- 이미 다른 AI가 하고 있나? → `notes/agents/log.md` 확인
- 이 일이 한국에서 실제로 실행되나? → 그렇다면 Pickle
- 결과가 어디 남나? → 경로나 링크를 먼저 정하고 시작

---

## 5. 주고받는 형식

- 일을 줄 때: `notes/agents/task-card.md`의 **TASK** 형식 (ID·담당·목표(숫자)·입력·제한·반환 형식).
- 결과를 받을 때: `notes/agents/context.md`의 **RESULT** 형식 (Status / What I did / Output / New facts / Next step).
- 기록: 받은 결과는 `notes/agents/log.md` 맨 위에 한 줄 추가하고, 프로젝트 파일에 저장한다.
- "New facts"가 나오면 `notes/agents/context.md`를 갱신한다. 원본은 하나만 둔다.

---

## 6. 아직 비어 있는 것 (다음에 채울 것)

| 비어 있는 것 | 채우는 AI | 비고 |
|---|---|---|
| `validate_report.py` (리서치 리포트 검증 스크립트) | Codex | 아직 없음. 루프 1의 3번을 돌리려면 필요 |
| 리서치 리포트 저장 위치 규칙 | Claude Code | 지금은 `projects/<주제>/research/`로 잡아 둠 — 실제로 써 보고 바꾼다 |
| Claude Duet·Meta Muse의 GitHub 접근 여부 | Jae | 접근이 없으면 붙여넣기 동기화(`notes/agents/README.md`) |
| `log.md` 자동 기록 | Claude Code | 지금은 손으로 한 줄 추가 |
| Pickle의 24시간 감시 목록 | Pickle | 감시할 메일·사이트를 여기에 적어 두면 루프가 짧아진다 |

---

## 7. 파일 지도

| 파일 | 역할 |
|---|---|
| `AI_SYSTEM.md` (이 파일) | AI끼리의 역할·루프·인수인계 규칙 |
| `CLAUDE.md` | 모든 AI가 따르는 작업 규칙의 원본 |
| `AGENTS.md` | Codex·ChatGPT 등 다른 AI가 시작할 때 읽는 순서 |
| `notes/agents/README.md` | AI 허브 사용법, 동기화 방법 |
| `notes/agents/context.md` | Jae 소개 팩(Public/Private), RESULT 형식 |
| `notes/agents/task-card.md` | 일 맡기는 템플릿 |
| `notes/agents/log.md` | 누가 무슨 일을 맡았고 어디에 결과가 있는지 |
| `notes/pickle-profile.md` | Pickle에게 주는 Jae 프로필·승인 규칙 |
| `notes/coach.md` | 코치 규칙·주간 스코어보드 |
| `projects/project-hub/README.md` | 프로젝트 관제탑(중요도 × 긴급도) |

---

## 8. 이 문서를 고치는 방법

- 역할·루프·규칙이 바뀌면 이 파일을 고치고 맨 위 **마지막 업데이트** 날짜를 바꾼다.
- `CLAUDE.md`의 규칙은 `CLAUDE.md`에서만 고친다. 이 파일에 복사해 두지 않는다.
- AI를 새로 쓰기 시작하면 §2 표에 한 줄 추가하고, §6에서 그 AI가 맡을 빈칸을 채운다.
- 이 파일을 읽는 AI는 "내 역할이 아닌 일"이면 실행하지 말고, 담당 AI에게 넘길 **TASK 한 장**만 써서 돌려준다.
