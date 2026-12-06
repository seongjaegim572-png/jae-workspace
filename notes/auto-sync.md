# 자동 동기화

- 매 턴이 끝나면 `.claude/hooks/auto-sync.sh`가 세션 브랜치를 커밋·푸시한다.
- `claude/*` 브랜치에 푸시되면 GitHub Action이 `main`에 합친다.
- 충돌이 나면 Action이 실패하고 메일이 온다. 그때만 Claude에게 "main 합쳐서 충돌 고쳐줘"라고 하면 된다.
