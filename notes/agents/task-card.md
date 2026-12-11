# Task card (copy, fill, paste into the agent)

```
TASK — [ID: YYMMDD-short-name, e.g. 261211-reel-hooks]
Agent: (Claude Code / Duet / ChatGPT / Muse / Pickle)
Goal: (one sentence. What does "done" look like, with a number?)
Input: (files, links, notes the agent needs)
Limits: (deadline, length, what NOT to do. Never post/pay/contact for me.)
Return: use the RESULT format in context.md
```

## Example
```
TASK — 261211-reel-hooks
Agent: Muse
Goal: 10 hook lines for a Reel about making a beat in 5 minutes. Done = 10 lines under 8 words.
Input: my last two 1M-view Reels were about me, not tips.
Limits: today. English. No hashtags.
Return: use the RESULT format in context.md
```

## Paste-back to Claude Code
"Log this result:" + the RESULT block. Claude Code updates `log.md` and the project file.
