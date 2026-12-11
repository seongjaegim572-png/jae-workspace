# AI Agent Hub

One place to run all of Jae's AI agents. Last update: 2026-12-11.

## The 3 rules
1. **One source of truth = this repo.** Agents don't remember each other. The repo does.
   If it isn't in the repo, it didn't happen.
2. **One task = one agent = one task card.** Never give the same task to two agents
   (except on purpose, for a second opinion).
3. **Every result comes back to the repo.** Paste the agent's answer to Claude Code,
   or let the agent write it via GitHub. Then log it in `log.md`.

## How it flows (hub and spoke)
```
            context.md (who Jae is, goals, rules)
                     │  paste or link
   ┌────────┬────────┼────────┬────────┐
 ChatGPT  Duet     Muse     Pickle   Claude Code
   └────────┴────────┴────────┴────────┘
                     │  result
              log.md + project files  ← Claude Code saves it
```
Claude Code is the hub because it can read and write this repo (git).

## Who does what (routing table)
Pick the **first** agent in the row. Use the second only if the first can't.

| Task type | Best agent | Why | Backup |
|---|---|---|---|
| Save, organize, update files and plans. Websites, code | **Claude Code** | Only one that writes to this repo | ChatGPT (Codex) |
| Long writing: essays, applications, scripts | **Claude Code** | Keeps your voice + files in one place | ChatGPT |
| Background errands across email/calendar/apps that run while you're busy | **Claude Duet** | Proactive, keeps running after you close the app, asks before send/pay/delete | Muse |
| Second opinion, brainstorm, image making, voice chat | **ChatGPT** | Different model = different blind spots | Muse |
| ChatGPT-hosted portfolio site (HAA site) | **ChatGPT** | The live Site lives there (see `projects/haa-portfolio/AGENTS.md`) | none |
| Instagram / WhatsApp stuff: Reel ideas, IG-style images, web forms | **Meta Muse** | Built into Meta apps; Muse Image can take IG accounts as a prompt | ChatGPT |
| Coordinating with people: friends, collaborators, plans, intros | **Pickle** | Agent-to-agent chat with other people's Pickles | Duet |

Not sure? Default to **Claude Code**, and it will route it.

## Daily use (2 minutes)
1. Write a task card (copy `task-card.md`). Fill 5 lines.
2. Open the agent. Paste `context.md` (first time only, or if it forgets) + the card.
3. When it's done, paste the result back here: "log this result: ..."
4. Claude Code updates `log.md` and the project file.

## Weekly sync (Friday, 10 minutes)
1. Open `log.md`. Anything "Waiting" for more than 7 days? Close it or re-assign it.
2. Did any agent learn something new about you (new goal, new decision)?
   → tell Claude Code, it updates `context.md`.
3. Re-paste the new `context.md` into each agent's memory / custom instructions
   (only if it changed — the "Last update" date tells you).
4. Add the numbers to your weekly review in `notes/weekly/`.

## Where each agent keeps the context
| Agent | Where to put `context.md` |
|---|---|
| Claude Code | Reads the repo itself. Nothing to do |
| Claude Duet | Paste into the first message of each task, or its instructions/memory |
| ChatGPT | Settings → Personalization (custom instructions / memory), or GitHub connector to this repo |
| Meta Muse | Paste at the start of the task |
| Pickle | Its memory / owner rules. Only the "Public" part (see `context.md`) |

## Safety rules (all agents)
- Agents prepare. **Jae posts, submits, pays, and contacts people himself.**
- Never give any agent: passwords, API keys, patient info, health info, military info.
- Pickle and Muse talk to other people/apps: give them only the **Public** part of `context.md`.
- Duet and Muse ask before sending/paying — read the request before you tap "approve".

## Files here
- `context.md` — paste-able "who is Jae" pack. One version for all agents.
- `task-card.md` — task template + return template.
- `log.md` — every task, who has it, status, where the result is.
