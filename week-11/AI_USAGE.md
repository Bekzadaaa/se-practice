# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (cloud session) | claude-sonnet-5-5 | the feature: mock adapter, explain.ts, the button (Task 3); the tests E1-E9; the screenshots; drafts of the lab-report.md sections | app/src/booking.ts, app/src/explain.ts, app/src/explain.test.ts, app/src/App.tsx, app/src/components/ExplainPanel.tsx, app/src/index.css, evidence/*.png, lab-report.md |
| Claude Code, three sub-agents with no tools (one per prompt) | claude-sonnet-5-5 | the three prompts compared (Task 4) | none — a fresh chat per prompt |
| Claude Code, read-only Plan sub-agent | claude-sonnet-5-5 per the session log (opus was requested, but I cannot confirm it was served) | read-only agentic review (Task 6) | none — "Do not edit files"; `git status` showed 0 changes afterwards |
| Claude Code (cloud session) | claude-sonnet-5-5 | the two fixes (Task 7): V1 and V3 | app/src/explain.ts, app/src/explain.test.ts |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** no, not yet
The decisions in §4.2 were made by the assistant in the working session, and the report was drafted by it. I have not yet read every changed file myself; I will do that before I submit and change this to yes only if I have.

**No API key, token or provider call is anywhere in `app/src/`:** yes
The checker's X4 and X5 pass, and I searched `src/` for keys, SDK imports, provider URLs and `VITE_` variables.

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes
It was a read-only Plan sub-agent; `git status` showed 0 changed files afterwards.

**I labelled every finding in §7.3 after verifying it myself:** no, not yet
The checks in §7.3 were run and the labels set by the assistant (not from the reviewer's confidence). I have not re-run them myself yet.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
No other tool than the one in the table: Claude Code, claude-sonnet-5-5, drafted every section of lab-report.md except §10, and I wrote none of it. The chat of the building step was not kept, so the answer in §4.1 was written afterwards from the diff.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes, with one limit
The test runs in §2.2, §6.2 and §8.3 are real terminal output, unedited, but from a stand-in runner and not from Vitest (Vitest could not be installed in the sandbox; see §9). I still have to replace them with real `npx vitest run` output.

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** no, not yet
I have not yet gone through `explain.ts` myself.

**Anything I accepted from the AI without fully understanding it:**
So far all of it: `explain.ts` (the regular expressions in `validateOutput` and the timeout race in `callWithTimeout`), `ExplainPanel.tsx` and the changes to `booking.ts` and `App.tsx`. I have not yet read them with the checks in §4.2 in my hand.

Signed: (to be signed by Sultan Bekzada after the lines above are true)
Date:
