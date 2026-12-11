# AI Usage Disclosure — Week 13

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai, Claude Code cloud session) | Claude Opus 5.5 (claude-opus-5-5) | the change and the regression test (Parts 3–4), if an assistant wrote any of it | week-13/app/src/checker.ts, src/checker.test.ts, src/duration-feedback.test.ts, app/README.md, app/.gitignore |
| Claude (claude.ai, Claude Code cloud session) | Claude Opus 5.5 (claude-opus-5-5) | the simulated AI-agent review (Part 7) | none — a chat, read-only |
| Claude (claude.ai, Claude Code cloud session) | Claude Opus 5.5 (claude-opus-5-5) | the background-agent task, with the deck's prompt (Part 8) | none — a chat |
| Claude (claude.ai, Claude Code cloud session) | Claude Opus 5.5 (claude-opus-5-5) | the issue texts, the PR description, the publish script, the first draft of lab-report.md (sections 1–6, 8, 9) incl. the draft classifications in 8.2 | week-13/lab-report.md, week-13/evidence/before.png, after.png, fix.diff |

**Every line of the change and the test was read by me before I committed it:** <!-- yes / no: answer after reading fix.diff -->

**My pull request was approved by a classmate, never by me or by a second account of mine:** yes — no approval yet at the time of writing; only the requested classmate may approve

**My reviewer never pushed, merged or committed a suggestion in my repository:** yes

**The review comments I wrote on my classmate's PR are my own, not an assistant's:** <!-- yes / no: after you review their PR yourself -->

**I classified every AI finding in §8.2 after checking it myself:** <!-- yes / no: the checks were run in the Claude session (outputs in 5.1 and 8.2); re-check them yourself before you answer yes -->

**I used another assistant as well (to write the issues, the PR description, to explain an error …):** no — the same Claude session wrote the issue texts and the PR description (row 4 above)

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes — the runs were made in the Claude Code cloud sandbox (paths /home/claude/...), on the same files that are committed

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. -->

Signed: Sultan Bekzada
Date: 2026-12-11
