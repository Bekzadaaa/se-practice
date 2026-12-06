# Week 12 — Lab report

**Name:** Sultan Bekzada
**Group:** (fill in your group)
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | 5e222d5 |
| Code-based stack (language, framework, test runner) | TypeScript, React 18 + Vite, Vitest (the Week 11 project) |
| Low-code builder | Google Sheets (free plan, a sheet with formulas) - chosen by the assistant for me; I confirm it when I import the file |
| Assistant (tool) | Claude Code (cloud session) |
| Its exact model (with its version, or `not displayed`) | claude-sonnet-5-5 |
| Where the code build ran (Bolt.new / my computer / Codespace) | Claude Code cloud sandbox (no Bolt.new, no local machine); the tests ran with a stand-in runner, see 2.2 |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 5e222d5 (branch week-12, commit "baseline frozen") |
| The availability function (file and name) | `app/src/booking.ts`, `canBook` (`availabilityReason` gives the reason code; the rules are in `evaluateBooking`) |
| The booking data the page holds now | Room A-101: Intro to Algorithms 08:30-10:00 and Physics Seminar 13:00-14:30; three other rooms (B-204 two bookings, C-301 blocked with one, D-105 none); the page takes a start and an END, the current time defaults to the real clock |
| The behaviour I expect, in one sentence | A request is available only if it starts after now, ends within the day, lasts at most 2 hours, the room is not blocked and it overlaps no booking. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

Honest note: `vitest` cannot be installed in the sandbox this was prepared in (no network), so the output below is NOT a Vitest run. It comes from a stand-in runner (first line `SHIM RUN (not Vitest)`) that runs the same `*.test.ts` files with the same calls. The command to run for real is `npx vitest run` in `week-12/app/`; the real output has to replace this block.

Command: stand-in runner on `week-12/app` at commit 5e222d5

```text
SHIM RUN (not Vitest) — 2 test files
 ✓ AC1 — 0 ≤ start < end ≤ 1440 and start after now > T02 AC1: 540–570 starts exactly at the current time → Unavailable
 ✓ AC1 — 0 ≤ start < end ≤ 1440 and start after now > T03 AC1: 720–720 has zero duration → Unavailable
 ✓ AC1 — 0 ≤ start < end ≤ 1440 and start after now > T04 AC1: 750–720 is reversed → Unavailable
 ✓ AC1 — 0 ≤ start < end ≤ 1440 and start after now > T05 AC1: 1380–1441 ends after 24:00 → Unavailable
 ✓ AC1 — 0 ≤ start < end ≤ 1440 and start after now > X1 AC1: 1380–1440 ends exactly at 24:00 → Available
 ✓ AC1 — 0 ≤ start < end ≤ 1440 and start after now > AC1 boundary: 541–600 starts one minute after now → Available
 ✓ AC2 — at most 120 minutes > T06 AC2: 720–840 is exactly 120 minutes → Available
 ✓ AC2 — at most 120 minutes > T07 AC2: 720–841 is 121 minutes → Unavailable
 ✓ AC3 — blocked room > T13 AC3: 660–720 in a blocked room → Unavailable
 ✓ AC4 — overlaps rejected, touching allowed > T01 AC4: 660–720 touches the end of 600–660 → Available
 ✓ AC4 — overlaps rejected, touching allowed > T08 AC4: 570–600 touches the start of 600–660 → Available
 ✓ AC4 — overlaps rejected, touching allowed > T09 AC4: 630–690 partially overlaps 600–660 → Unavailable
 ✓ AC4 — overlaps rejected, touching allowed > T10 AC4: 570–690 contains 600–660 → Unavailable
 ✓ AC4 — overlaps rejected, touching allowed > T11 AC4: 615–645 lies inside 600–660 → Unavailable
 ✓ AC4 — overlaps rejected, touching allowed > T12 AC4: 600–660 is identical to the booking → Unavailable
 ✓ AC4 — overlaps rejected, touching allowed > T14 AC4: 630–690 with bookings = [] → Available
 ✓ AC4 — overlaps rejected, touching allowed > X2 AC4: 660–720 touches 600–660 and 720–780 at once → Available
 ✓ AC4 — overlaps rejected, touching allowed > AC4 boundary: 659–720 shares one minute (659) with 600–660 → Unavailable
 ✓ AC5 — checking does not change the booking data > AC5: an Available check (660–720) leaves the bookings exactly as before
 ✓ Week 08 regression tests > BUG-A AC4: 600–660 touches 540–600 and 660–720 on both sides → Available
 ✓ Week 08 regression tests > BUG-B AC5: 720–780 touches nothing → Available, and the bookings are unchanged
 ✓ Week 10 regression tests > R1 AC6: an Unavailable decision always comes with a reason — start NaN (an unparseable time)
 ✓ Week 10 regression tests > R1 AC1-AC4: the decision and the reasons agree on a grid of valid requests
 ✓ the reason code comes from the deterministic checker (F1) > F1: every reason code, in the order of the rules
 ✓ the reason code comes from the deterministic checker (F1) > F1: canBook is true exactly when the reason is available
 ✓ E1-E5: the explanation agrees with the checker (F2) > E1 F2: available (11:00-12:00, now 09:00, booking 10:00-11:00) says available
 ✓ E1-E5: the explanation agrees with the checker (F2) > E2 F2: overlap (10:30-11:30) says unavailable and mentions the overlap
 ✓ E1-E5: the explanation agrees with the checker (F2) > E3 F2: a blocked room gets room_blocked and says so
 ✓ E1-E5: the explanation agrees with the checker (F2) > E4 F2: invalid time (12:30-12:00) gets invalid_time
 ✓ E1-E5: the explanation agrees with the checker (F2) > E5 F2: past time (08:00-08:30 at 09:00) gets past_time
 ✓ E6-E7: bad input is rejected before the adapter is called (F3) > E6 F3: a blank room label is rejected and the adapter is not called
 ✓ E6-E7: bad input is rejected before the adapter is called (F3) > E7 F3: a 500-character room label is rejected and the adapter is not called
 ✓ E6-E7: bad input is rejected before the adapter is called (F3) > F3: malformed times, unknown reason codes and contradicting fields are rejected
 ✓ E6-E7: bad input is rejected before the adapter is called (F3) > F3: an instruction inside the room label is treated as data, never obeyed
 ✓ E8-E9: when the model fails, the page still works (F4) > E8 F4: an adapter that never answers times out into the fallback
 ✓ E8-E9: when the model fails, the page still works (F4) > E8 F4: the timeout aborts the adapter through its AbortSignal
 ✓ E8-E9: when the model fails, the page still works (F4) > E9 F4: an adapter that throws gives the fallback
 ✓ E8-E9: when the model fails, the page still works (F4) > E9 F4: an adapter that throws synchronously also gives the fallback
 ✓ F2: an answer that contradicts the decision is never shown > F2: "available" for an overlap is replaced by the fallback
 ✓ F2: an answer that contradicts the decision is never shown > F2: "unavailable" for an available request is replaced by the fallback
 ✓ F2: an answer that contradicts the decision is never shown > F2: "does not overlap" is fine for an available request
 ✓ F2: an answer that contradicts the decision is never shown > F2: an invented time is rejected
 ✓ F2: an answer that contradicts the decision is never shown > F2: empty, too long, three-sentence and non-string answers are rejected
 ✓ F5: the explanation never changes the decision > F5: isAvailable and reasonCode come back exactly as the checker gave them
 ✓ F5: the explanation never changes the decision > F5: the fallback text is built from the reason code only
 ✓ V1: negations the word list missed must not pass for an available request > V1 F2: curly apostrophes, "not currently", "no longer" and "will not be" are unavailable, not available
 ✓ V1: negations the word list missed must not pass for an available request > V1 F2: "free" next to an overlap does not make the answer agree with Unavailable
 ✓ V1: negations the word list missed must not pass for an available request > V1 F2: honest wording is still accepted
 ✓ V3: the stated reason must be the checker’s reason > V3 F2: "blocked" or "at most 2 hours" for an overlap is rejected
 ✓ V3: the stated reason must be the checker’s reason > V3 F2: an unavailable answer that names no reason at all is rejected
 ✓ V3: the stated reason must be the checker’s reason > V3 F2: the right reason is accepted for every unavailable code
 ✓ V3: the stated reason must be the checker’s reason > V3 F2: the mock adapter’s own answer passes for every reason code

 Tests  52 passed (52)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->

`evidence/baseline.png` is the page as it was at commit 5e222d5, before any change: room A-101, current time 09:00, start 11:30, end 12:30, after "Check availability". The decision is **Available**. The page asks for a start and an end, which is why Part 3 has to change the form to a start and a duration.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->

As a student, I want to enter a start time and a duration for Room A-101 and see Available or Unavailable with a clear reason, so that I know whether I can request the room before I try to book it.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | Rule `past_time`: the start must be after `now` (start <= now is rejected). Message "Choose a start time later than now." | Formula on the `Check` sheet: `startMin <= nowMin` gives `past_time` and the same message |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Rules `invalid_time` (not a whole number, 0 or less, or the end after 24:00) and `too_long` (more than 120). Messages "Enter a duration from 1 to 120 minutes." and "A booking can last at most 120 minutes." | Formulas: `INT` test and `<= 0` give `invalid_time`, `> 120` gives `too_long`, same two messages |
| SC3 | Overlapping bookings are unavailable. | Rule `overlap`: start < booking end and end > booking start, against B1 10:00-11:00 and B2 14:00-15:00. Message names the booking. | `SUMPRODUCT` over the `Bookings` sheet with the same two comparisons; the message names the booking |
| SC4 | Blocked room is unavailable. | Checkbox "Room is blocked" (`roomBlocked`): gives `room_blocked` and "Room A-101 is blocked." | Drop-down yes / no in `Check!B5`: yes gives `room_blocked` and the same message |
| SC5 | Display a clear decision without changing existing bookings. | The panel shows `isAvailable`, `reasonCode` and the message; the check only reads the bookings (they are frozen), and the list of bookings next to it never changes. | Three output cells (`isAvailable`, `reasonCode`, `message`); the formulas only read the `Bookings` sheet, nothing writes to it |
| SC6 | Invalid input receives understandable feedback. | A duration like `abc`, `-5` or `1.5`, or a start like `25:99`, gives `invalid_time` and the "Enter a duration..." or "Enter a time as HH:MM" message in plain text, never a crash. | The same inputs give `invalid_time` and the same message through `IFERROR`; no error value is shown |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | text `HH:MM`, same day | text input `#start` (placeholder 11:30) | `Check!B3`, plain-text cell |
| `durationMinutes` | whole number of minutes | text input `#duration` (text on purpose, so that `abc` can be typed and rejected) | `Check!B4`, plain-text cell |
| `roomBlocked` | yes / no | checkbox "Room is blocked" | `Check!B5`, drop-down yes / no |
| `now` | text `HH:MM` (09:00 in the tests) | text input `#now` | `Check!B6`, plain-text cell, 09:00 |
| `bookings` | fixed list B1 10:00-11:00, B2 14:00-15:00, never changed by a check | constant in `app/src/data/rooms.ts` (room a-101), shown in the list next to the form | sheet `Bookings`, rows 2 and 3; only read |
| `isAvailable` | true / false | the word Available / Unavailable in the result panel (`data-is-available`) | `Check!B9`, TRUE / FALSE |
| `reasonCode` | one of invalid_time, past_time, too_long, room_blocked, overlap, available | the code in the result panel (`.reason-code`) | `Check!B10` |
| `message` | the sentence the student sees | the sentence in the result panel (`.message`, plain text) | `Check!B11` |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | | | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | | | | |
| T8 | run T1-T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
