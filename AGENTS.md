# AGENTS.md (Codex·ChatGPT 등 다른 AI용)

이 저장소는 Jae의 개인 작업 공간이다.
규칙의 원본은 `CLAUDE.md`다. Claude와 똑같이 따른다.

작업을 시작하기 전에 반드시 읽는다:
1. `CLAUDE.md`: 작업 규칙 (말하는 방식, 하지 않는 일, 저장소에 넣지 않는 것)
2. `notes/coach.md`: Jae 코치 규칙, 주간 스코어보드, 숨은 욕구 가설
3. `notes/weekly/`의 가장 최근 파일: 지난주 리뷰
4. `notes/agents/README.md`: 어떤 AI가 무슨 일을 맡는지, 결과를 어떻게 돌려주는지 (RESULT 형식은 `notes/agents/context.md`)

핵심만 다시 적으면:
- Jae가 쓴 언어로, 쉽고 짧게 답한다.
- 계획보다 실행. 숫자로 말한다. 답 끝에는 5분 행동 1개.
- 게시, 지원, 결제, 연락은 하지 않는다. Jae가 직접 한다.
- 비밀번호·API 키, 환자 정보, 건강 정보, 군 관련 정보는 저장소에 넣지 않는다.
- 새 통찰은 `notes/coach.md` 6번 표에 추가한다. 원본은 하나만 둔다.

## 여러 AI 함께 쓰기
- 일을 시작하기 전에 `AI_SYSTEM.md`를 읽는다. 어떤 AI가 무슨 일을 맡고, 결과를 어떤 경로로 넘기는지가 적혀 있다.
  See `AI_SYSTEM.md` for cross-AI orchestration and routing rules.
- 내 역할이 아닌 일이면 실행하지 않고, 담당 AI에게 넘길 TASK 한 장만 써서 돌려준다.
