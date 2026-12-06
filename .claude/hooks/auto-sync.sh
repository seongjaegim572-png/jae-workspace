#!/usr/bin/env bash
# Auto-sync: after every Claude turn, commit and push this session's branch.
# Never blocks Claude: always exits 0.
cd "${CLAUDE_PROJECT_DIR:-$(git rev-parse --show-toplevel 2>/dev/null)}" 2>/dev/null || exit 0
branch=$(git symbolic-ref --short HEAD 2>/dev/null) || exit 0
# Only session branches. main is updated by the GitHub Action, not here.
case "$branch" in claude/*) ;; *) exit 0 ;; esac
# Skip while a merge/rebase is in progress.
gd=$(git rev-parse --git-dir)
[ -e "$gd/MERGE_HEAD" ] || [ -d "$gd/rebase-merge" ] || [ -d "$gd/rebase-apply" ] && exit 0

if [ -n "$(git status --porcelain)" ]; then
  git add -A
  # Safety: never commit secret-looking files or files over 50 MB.
  git diff --cached --name-only -z | while IFS= read -r -d '' f; do
    case "$(basename "$f")" in
      .env|.env.*|*.pem|*.key|*credentials*|*secret*|id_rsa*) git reset -q -- "$f" ;;
    esac
    [ -f "$f" ] && [ "$(stat -c%s "$f" 2>/dev/null || echo 0)" -gt 52428800 ] && git reset -q -- "$f"
  done
  git diff --cached --quiet || git commit -q -m "Auto-sync: session changes" -m "Committed automatically by the Stop hook (.claude/hooks/auto-sync.sh)." || true
fi

# Push if anything is not on the remote yet.
if ! git rev-parse -q --verify "origin/$branch" >/dev/null || [ -n "$(git rev-list "origin/$branch..HEAD" 2>/dev/null)" ]; then
  for d in 2 4 8 16; do
    timeout 60 git push -q -u origin "$branch" 2>/dev/null && break
    sleep $d
  done
fi
exit 0
