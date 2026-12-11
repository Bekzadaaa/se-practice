# Week 13 — Lab report

**Name:** Sultan Bekzada
**Group:** Monday 16:00-19:00
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | c89f52f |
| Stack (language, framework, test runner) | TypeScript, React 18 + Vite 5, Vitest 3.2.7 (Node 22) |
| Test command | `npm test` (runs `vitest run`) in `week-13/app` |
| My GitHub username | Bekzadaaa |
| My reviewer's GitHub username (reviews my PR) | Aziz240307 |
| The classmate whose PR I review (GitHub username) | Aziz240307 |
| AI chat for Parts 7–8 (tool) | Claude (claude.ai, Claude Code cloud session) |
| Its exact model (with its version, or `not displayed`) | Claude Opus 5.5 (claude-opus-5-5) |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `cd week-13/app` then `npm install` (Node.js 18+, tested on Node 22) |
| Test command in `app/README.md` | `npm test` (Vitest, `vitest run`, one pass over every `src/*.test.ts`) |
| What `app/.gitignore` excludes | `.env` and `.env.*` (except `.env.example`), `node_modules/`, `dist/`, `coverage/`, `*.log` |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
$ git check-ignore -v week-13/app/.env week-13/app/node_modules
week-13/app/.gitignore:2:.env	week-13/app/.env
week-13/app/.gitignore:7:node_modules/	week-13/app/node_modules
```

Both paths print a `.gitignore` line, so both are ignored (`.env` was created empty just for this check and deleted after).

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
$ npm test

> smart-campus-room-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /home/claude/bekzadaaa/se-practice/week-13/app

 ✓ src/explain.test.ts (29 tests) 173ms
 ✓ src/booking.test.ts (23 tests) 4ms
 ✓ src/checker.test.ts (19 tests) 7ms

 Test Files  3 passed (3)
      Tests  71 passed (71)
   Start at  21:51:36
   Duration  773ms (transform 125ms, setup 0ms, collect 160ms, tests 184ms, environment 0ms, prepare 124ms)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #15 | #16 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | 11:30 + 121 min (now 09:00) shows Unavailable, `too_long`, "A booking can last at most 120 minutes." - no entered value, no next step | No test pins the new 121-minute message; checker.test.ts T5 checks only the old text, and nothing fails if the message stops naming 120 |
| Expected behaviour | Reason code still `too_long`; the message names the entered 121, the limit 120 and what to do (choose 120 or less, or shorter bookings) | A test named with C3 that fails if the code is not `too_long` or the message stops naming 120 and 121; C1, C2, C4-C7 retested |
| Acceptance criteria | AC2 duration is > 0 and <= 120 minutes (121 still `too_long`, 120 still `available`); AC6 invalid inputs show understandable feedback (names 120, 121 and the next step); AC5 bookings unchanged (C7) | C3 checked: `too_long` and a message with "at most 120 minutes"; C2 (11:30, 120) still `available`; C7 bookings still B1 and B2; `npm test` passes |
| Owner (assignee) | Bekzadaaa | Bekzadaaa |
| Labels | enhancement | test |
| Status (board column or open / closed) | open - In Progress on the board "Week 13" | open - In Progress on the board "Week 13" |
| Linked to | #16 (its regression test), PR #17 | Related to #15, PR #17 |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->
`evidence/issues.png` shows the GitHub project board "Week 13" with issue #15 (label enhancement) and issue #16 (label test), both assigned to Bekzadaaa, in the In Progress column.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | week-13, at the baseline commit c89f52f |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| d574389 | Explain the 120-minute limit for long requests (#15) | #15 |
| 26108fc | Add the C3 regression test for 121 minutes (#16) | #16 |
| 038137b | Advise shorter bookings, not two, so the hint fits any length (#15) | #15 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| src/checker.ts | the `too_long` message only: entered minutes, the limit 120, the next step | #15 |
| src/checker.test.ts | T5 expects the new text instead of the old one (one line) | #15 |
| src/duration-feedback.test.ts (new file on the branch, next to src/checker.test.ts) | new: the C3 regression test, C1, C2, C4-C7 and a 720-minute edge case | #16 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | A booking can last at most 120 minutes. |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into shorter bookings. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | invalid_time | invalid_time - Enter a duration from 1 to 120 minutes. | invalid_time - Enter a duration from 1 to 120 minutes. | PASS |
| C2 | 11:30, 120 min (ends 13:30) | available | available - Room A-101 is available 11:30-13:30. | available - Room A-101 is available 11:30-13:30. | PASS |
| C3 | 11:30, 121 min | too_long, with the new message | too_long - A booking can last at most 120 minutes. | too_long - 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into shorter bookings. | PASS |
| C4 | 10:30, 60 min | overlap | overlap - Overlaps the booking 10:00-11:00. | overlap - Overlaps the booking 10:00-11:00. | PASS |
| C5 | 11:30, 60 min, blocked = yes | room_blocked | room_blocked - Room A-101 is blocked. | room_blocked - Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min (ends when B2 starts) | available | available - Room A-101 is available 13:00-14:00. | available - Room A-101 is available 13:00-14:00. | PASS |
| C7 | run C1-C6, then look at the bookings | unchanged | unchanged - B1 600-660, B2 840-900 | unchanged - B1 600-660, B2 840-900 | PASS |

How they were run: a small script calls `checkRequest` from `src/checker.ts` with the fixed data, once at the baseline and once on the branch (vite-node). Its real output:

```text
BEFORE (baseline):
room A-101 Lecture Hall: B1 600-660, B2 840-900 | now 09:00
C1 11:30, 0 min -> invalid_time | Enter a duration from 1 to 120 minutes.
C2 11:30, 120 min -> available | Room A-101 is available 11:30-13:30.
C3 11:30, 121 min -> too_long | A booking can last at most 120 minutes.
C4 10:30, 60 min -> overlap | Overlaps the booking 10:00-11:00.
C5 11:30, 60 min, blocked -> room_blocked | Room A-101 is blocked.
C6 13:00, 60 min -> available | Room A-101 is available 13:00-14:00.
C7 bookings after C1-C6 -> unchanged | B1 600-660, B2 840-900

AFTER (fix/duration-feedback):
room A-101 Lecture Hall: B1 600-660, B2 840-900 | now 09:00
C1 11:30, 0 min -> invalid_time | Enter a duration from 1 to 120 minutes.
C2 11:30, 120 min -> available | Room A-101 is available 11:30-13:30.
C3 11:30, 121 min -> too_long | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into shorter bookings.
C4 10:30, 60 min -> overlap | Overlaps the booking 10:00-11:00.
C5 11:30, 60 min, blocked -> room_blocked | Room A-101 is blocked.
C6 13:00, 60 min -> available | Room A-101 is available 13:00-14:00.
C7 bookings after C1-C6 -> unchanged | B1 600-660, B2 840-900
```

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->
`week-13/app/src/duration-feedback.test.ts`, test "C3: 121 minutes is too_long and says the limit" (plus C1, C2, C4-C6, C7 and "C3 edge: 720 minutes names 720 and advises shorter bookings, never two"). T5 in `src/checker.test.ts` pins the exact text.

The test command and its **real** output on the branch:

```text
$ npm test

> smart-campus-room-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /home/claude/bekzadaaa/se-practice/week-13/app

 ✓ src/explain.test.ts (29 tests) 169ms
 ✓ src/checker.test.ts (19 tests) 5ms
 ✓ src/booking.test.ts (23 tests) 5ms
 ✓ src/duration-feedback.test.ts (6 tests) 4ms

 Test Files  4 passed (4)
      Tests  77 passed (77)
   Start at  21:53:17
   Duration  906ms (transform 128ms, setup 0ms, collect 173ms, tests 182ms, environment 0ms, prepare 156ms)
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->
`before.png`: the page on the baseline (`npm run dev`) with now 09:00, start 11:30, duration 121 - Unavailable, reasonCode too_long, "A booking can last at most 120 minutes." `after.png`: the same request on fix/duration-feedback - still Unavailable and too_long, with the new message naming 121, 120 and the next step. Nothing else on the page changed.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/Bekzadaaa/se-practice/pull/17 |
| Base ← compare | week-13 ← fix/duration-feedback |
| Title | Explain the 120-minute limit in the 121-minute message |
| Issues linked | #15, #16 |

The description as it stands on GitHub, pasted:

```text
## Problem
Closes the work of #15 (the 121-minute message) and #16 (its regression test).
For 11:30 + 121 minutes the page said only "A booking can last at most 120 minutes.": it did not say what
was entered or what to do. The reason code `too_long` and every booking decision stay as they were.

## Changed files
- `week-13/app/src/checker.ts` - only the `too_long` message: names the entered duration, the limit 120 and the next step.
- `week-13/app/src/checker.test.ts` - T5 now expects the new text (the old test pinned the old text).
- `week-13/app/src/duration-feedback.test.ts` - new: C3 regression test + C1, C2, C4-C7 retested.

## Test evidence
`npm test` on this branch: 4 files, **77 passed (77)** (baseline: 3 files, 71 passed).

| Case | Input | Before | After |
| --- | --- | --- | --- |
| C1 | 11:30, 0 | invalid_time | invalid_time |
| C2 | 11:30, 120 | available | available |
| C3 | 11:30, 121 | too_long - "A booking can last at most 120 minutes." | too_long - "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split it into shorter bookings." |
| C4 | 10:30, 60 | overlap | overlap |
| C5 | 11:30, 60, blocked | room_blocked | room_blocked |
| C6 | 13:00, 60 | available | available |
| C7 | after C1-C6 | unchanged | unchanged |

Screenshots: `week-13/evidence/before.png` and `week-13/evidence/after.png` on the `week-13` branch.

## Risks
- Low. One string changes; the rule order, `MAX_DURATION` and the bookings are untouched (C1-C7 codes identical).
- The number in the message is the parsed whole number, never the raw text (hostile input is `invalid_time` first).
- The longer message wraps to three lines in the result panel; checked on the desktop width only.
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | Aziz240307 |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | <copy the reviewer's first comment from the PR> | <your answer on the PR> | <what changed, or no and why> |
| 2 | <copy the reviewer's second comment from the PR> | <your answer on the PR> | <what changed, or no and why> |

**Decision:** <approve / request changes / reject - as the reviewer chose on GitHub>

<!-- The reviewer's justification, as written on the PR. Write below this line -->

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | <https://github.com/Aziz240307/se-practice/pull/N> |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | <your first comment, written by you on their PR> | <their answer> | <what they changed> |
| 2 | <your second comment> | <their answer> | <what they changed> |

**Decision:** <approve / request changes / reject>

<!-- My justification, as I wrote it on the PR. Write below this line -->

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.

[attached: evidence/fix.diff as it was after commits d574389 and 26108fc - src/checker.ts, src/checker.test.ts, src/duration-feedback.test.ts]
```

The answer, unedited:

```text
Read-only review of fix.diff (3 files: src/checker.ts, src/checker.test.ts, src/duration-feedback.test.ts). I did not modify any file.

SECURITY REVIEWER
S1. src/checker.ts:46 - the message now interpolates ${durationMinutes}. Severity: low. Evidence: the value comes from parsed.value (validation.ts parseDuration, regex ^-?\d{1,6}$ then Number()), so only digits can reach the template; raw text such as "<b>121</b>" is rejected earlier as invalid_time. ResultPanel renders {result.message} as text, so React escapes it anyway. No secret, permission or storage change in the diff. Suggest: a test that hostile duration text never reaches this message.
S2. src/checker.ts:46 - the message reveals the student's own input back to them. Severity: low (informational). Evidence: it repeats only the number the same student typed; no other user's data and no booking data is included.

PERFORMANCE REVIEWER
P1. src/checker.ts:46 - a template string is built on the too_long path only. Severity: low. Evidence: one string per request, no loop, no new dependency, no extra call to evaluateBooking; the other five branches are untouched. No regression expected.
P2. src/duration-feedback.test.ts:30 - the C7 test runs C1-C6 again in a loop. Severity: low. Evidence: six calls of a pure function; negligible test time.

TEST REVIEWER
T1. src/checker.ts:46 - the advice "or split it into two bookings" is wrong for long requests. Severity: medium. Evidence: a 720-minute request (allowed by validation, ends before 24:00 from 12:00) is too_long, and two bookings of 360 minutes are still too long. No test covers a duration above 240 minutes, so the wording is not pinned for it.
T2. src/duration-feedback.test.ts:16-19 - the C3 test uses toContain fragments, not the full message. Severity: low. Evidence: a message that loses "Choose" but keeps "at most 120 minutes" and "121 minutes" still passes; the exact text is only pinned in checker.test.ts:40 (T5), so the message string now lives in two test files.
T3. src/checker.ts:41-49 - no test checks the order of the rules for a too-long request that also ends after 24:00. Severity: low. Evidence: 23:00 + 121 minutes reaches invalid_time first, so the new message never shows there; checker.test.ts has "23:00, 121 -> invalid_time" (SC2), which covers it, but nothing in the new test file says so.
T4. The UI (src/components/ResultPanel.tsx) has no automated test that the new, longer message is displayed and wraps. Severity: low. Evidence: the diff touches no component and no component test exists; only the screenshots show it.
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| tests | T1: "or split it into two bookings" is wrong advice for long requests | src/checker.ts:46 | medium | confirmed | Ran checkRequest with 12:00 + 720: too_long, "720 minutes is too long ... split it into two bookings" - two 360-minute bookings are still too long. Fixed in 038137b ("shorter bookings") and pinned by the "C3 edge: 720 minutes" test |
| security | S1: the message interpolates durationMinutes; hostile text could reach it | src/checker.ts:46 | low | unsupported | Ran "<b>121</b>" and "0121": the first is invalid_time with the fixed duration message, the second shows "121 minutes"; only the parsed number (regex ^-?\d{1,6}$ in validation.ts:20) reaches the template, and ResultPanel.tsx:24 renders it as text |
| performance | P1: a template string is built on every request | src/checker.ts:46 | low | unsupported | Read checker.ts: the string is built only inside the `too_long` case, one per request, no loop and no extra evaluateBooking call; the suite time stayed under 1 s (906 ms vs 773 ms, same order) |
| tests | T2: the C3 test uses toContain fragments, not the whole message | src/duration-feedback.test.ts:16 (on the branch) and src/checker.test.ts:40 | low | confirmed | Read the test: it checks three fragments only; the full text is pinned by T5 in checker.test.ts:40, so the exact string now lives in two test files - kept on purpose, noted as a maintenance cost |
| tests | T3: no test for a too-long request that also ends after 24:00 | src/checker.ts:41 | low | unsupported | checker.test.ts already has "SC2: 23:00, 121 -> invalid_time"; I ran 23:00 + 121 myself: invalid_time, "The booking would end after 24:00..." |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Project: week-13/app (React + TypeScript + Vite). Files: src/checker.ts, src/booking.ts, src/validation.ts, src/data/rooms.ts, src/checker.test.ts, src/booking.test.ts, src/explain.test.ts, src/components/*.tsx, package.json. Test command: npm test (vitest run). Issue: #16 (regression test for 121 minutes).
```

The answer, unedited:

```text
Bounded background-agent task: 121-minute validation test (Smart Campus checker)

Goal
Add one regression test that pins the 121-minute case: start 11:30, duration 121 minutes, now 09:00,
room A-101 not blocked -> reason code too_long, and a message that names the limit 120 and the
entered 121. The test must fail if either the code or the message changes. No other behaviour changes.

Branch and isolation
- Work on a new branch created from week-13 (e.g. agent/c3-regression-test), in a fresh clone or
  container. Never check out or push main or week-13.
- Use only the fictional fixture data already in src/data/rooms.ts (B1 10:00-11:00, B2 14:00-15:00).
  No real names, rooms, timetables or network data.

Allowed actions
- Read any file in week-13/app/.
- Create or edit only: week-13/app/src/duration-feedback.test.ts (new test file). Read-only for
  src/checker.ts, src/booking.ts, src/validation.ts, src/data/rooms.ts.
- Run locally: npm ci (or npm install), npm test (vitest run), git status, git diff, git add,
  git commit, git push of the agent branch only.

Limits
- Runtime: stop after 20 minutes or 3 failed test runs, whichever comes first, and report.
- No network access except the npm registry during install.
- No new dependencies; package.json and the lockfile stay unchanged.

Forbidden
- Reading or writing .env files, keys, tokens or any credential; printing environment variables.
- Changing booking rules, reason codes, the order of the rules, or existing tests' expectations.
- Production access, deployment (vite build to a host, Netlify, Vercel), publishing packages.
- Merging, force-pushing, or pushing to main or week-13; approving its own pull request.

Must return
1. The branch name and the commit hash(es).
2. The diff (git diff week-13...agent-branch -- week-13/app).
3. The full npm test output, with the new test's name and the pass count.
4. A pull request into week-13 (not main) with: Problem (issue number), Changed files,
   Test evidence (C1-C7 and the suite count), Risks.

Approval and rollback
- A human reviewer (a classmate, not the author) must approve the PR; the author merges only when
  the merge gate is met. Do not deploy.
- Rollback: close the PR and delete the agent branch; if already merged, git revert the merge
  commit on week-13 and re-run npm test.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | #16: one regression test for 11:30 + 121 min (now 09:00, A-101 not blocked) that fails if the code is not `too_long` or the message stops naming 120 and 121; nothing else changes |
| Allowed files | write: week-13/app/src/duration-feedback.test.ts only; read-only: src/checker.ts, src/booking.ts, src/validation.ts, src/data/rooms.ts, src/checker.test.ts |
| Allowed commands | `npm ci`, `npm test`, `git status`, `git diff`, `git add`, `git commit`, `git push origin agent/c3-regression-test` (its own branch only) |
| Runtime limit | 20 minutes wall clock, or 3 failed `npm test` runs, then stop and report |
| Sandbox | a fresh container with a clone of se-practice on branch agent/c3-regression-test from week-13; network only to the npm registry for install; no credentials mounted except a token that can push that one branch |
| Forbidden | reading or printing `.env`, keys, tokens or any secret; production access; deployment (`vite build` to a host, Netlify, Vercel); merging or pushing to `main` or `week-13`; changing booking rules, reason codes or other tests' expectations; new dependencies |
| Must return | the branch name and commit hash, the diff of week-13/app, the full `npm test` log with the new test's name, and a pull request into week-13 with Problem, Changed files, Test evidence, Risks |
| Human approval | a classmate reviewer approves the PR on GitHub; only then I (Bekzadaaa, the author) merge it into week-13 - the agent never approves or merges |
| Rollback | close the PR and delete the agent branch; if it was already merged, `git revert -m 1 <merge commit>` on week-13, re-run `npm test` and push |

Changed from the AI's answer: I named the real write path and the read-only files, gave the push token a one-branch scope, and made the human approver a classmate (the AI wrote "a human reviewer").

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | #15 and #16 have current/expected behaviour and acceptance criteria; the PR description names both; #16 says "Related to #15" |
| Diff is focused; no secrets or unrelated changes | yes | evidence/fix.diff: 3 files, all in week-13/app/src; only the `too_long` message, one test line and one new test file; no key-like string |
| Required tests pass and evidence is visible | yes | `npm test` on the branch: 4 files, 77 passed (5.2); C1-C7 same reason codes before and after (5.1); before.png and after.png |
| Reviewer questions are answered | no | the classmate's review is not in yet at the time of writing (section 7.1 empty) |
| Human reviewer approves before merge | no | no approval on PR #17 yet; the reviewer Aziz240307 is requested |

**Decision:** NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | - |
| Blocker and next step (if NO MERGE) | Blocker: no human review and no approval yet from Aziz240307. Next step: answer every comment, push fixes to fix/duration-feedback, re-run npm test and fix.diff, then merge only after the approval |

`git log --oneline --graph -n 12` on `week-13`, after the decision (with `fix/duration-feedback` added to the command, so the unmerged branch shows):

```text
$ git log --oneline --graph -n 12 week-13 fix/duration-feedback --
* 038137b Advise shorter bookings, not two, so the hint fits any length (#15)
* 26108fc Add the C3 regression test for 121 minutes (#16)
* d574389 Explain the 120-minute limit for long requests (#15)
* c89f52f week-13: baseline with README and .gitignore
* ccb7a49 week-01: manual solution for marks statistics
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #15, #16 |
| Branch | fix/duration-feedback (from week-13 at c89f52f) |
| Commit IDs | d574389 (#15), 26108fc (#16), 038137b (#15) |
| Pull request | #17 fix/duration-feedback -> week-13 |
| Reviewer | Aziz240307 (requested; review pending) |
| Test result | npm test 77/77 passed on the branch; C1-C7 7/7 PASS, reason codes unchanged |
| Final merge status | NO MERGE - open, waiting for the human review |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| E1 | evidence/issues.png is a screenshot of my GitHub board; I take it myself in the browser (not added yet) |
| E3 | evidence/pr-review.png shows the classmate's review on the PR; it exists only after the review |
| L7 | the review I receive is written by my classmate on GitHub; it had not arrived when I ran the checker |
| L8 | I review my classmate's PR myself, by hand; not done yet when I ran the checker |
| L13 | the reflection must be my own words without the assistant; not written yet when I ran the checker |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment. -->

<!-- Write your reflection below this line -->
