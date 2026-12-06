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
| Validation | `app/src/validation.ts`, `validateInputs` (with `parseClock`, `parseDuration`) | Reads the typed start, duration and now; anything that is not HH:MM or not a whole number of minutes, and a duration of 0 or less, becomes `invalid_time` with a message that says what to type. It knows nothing about bookings. |
| Availability calculation | `app/src/checker.ts`, `checkRequest`; the rules stay in `app/src/booking.ts`, `evaluateBooking` and `availabilityReason` | Joins validation and the rules into `isAvailable`, `reasonCode` and `message`. It writes no rule of its own and only reads the bookings. |
| UI display | `app/src/components/ResultPanel.tsx` and `AvailabilityForm.tsx`, wired in `app/src/App.tsx` | The form collects start, duration, blocked and now; the panel shows the decision, the code and the message as plain text. |

### 4.2 How to run it

```text
cd week-12/app
npm install
npm run dev          # open the page, usually http://localhost:5173
npx vitest run       # 71 tests: the 52 of Week 11 plus 19 new in src/checker.test.ts (T1-T8, SC1-SC6, validation)

Not run for real in the sandbox this was built in (no network, so no npm install): the page was bundled with esbuild and driven with
Playwright, and the tests ran with a stand-in runner (first line "SHIM RUN (not Vitest)"):
Tests  71 passed (71)
Stand-in run, commit 9a5b41d: Tests 71 passed (71). The real "npx vitest run" output has still to be pasted here.
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my Claude Code cloud sandbox (React + TypeScript, Vite, Vitest; the Week 11 project in week-12/app). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.

(The contract of README section 3 was given with it.)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
validation.ts (new)   validateInputs(raw): start and now must be HH:MM (00:00-23:59); the duration must be a whole number
                      (digits only, optional minus sign); 0 or less is invalid. Every problem is invalid_time with the message
                      "Enter a duration from 1 to 120 minutes." or "Enter the time as HH:MM, for example 11:30.".
checker.ts (new)      checkRequest(input) -> { isAvailable, reasonCode, message, request }. It validates, builds end = start + duration,
                      asks booking.ts for the reason code, and words the message (overlap names the booking). It never writes to the
                      bookings it receives.
booking.ts            NOT changed. The rules and their order (invalid_time, past_time, too_long, room_blocked, overlap) were already
                      the contract's; start <= now is past_time; touching is not overlap.
data/rooms.ts         Room A-101 now holds the contract's fixed data: B1 10:00-11:00 and B2 14:00-15:00 (before: 08:30-10:00 and 13:00-14:30).
AvailabilityForm.tsx  Start + duration (text inputs, so that "abc" can be typed and rejected) instead of start + end; no end-of-day box.
ResultPanel.tsx       Shows Available / Unavailable, "reasonCode: <code>" and the message, as text (React escapes it).
App.tsx               Calls checkRequest; the clock defaults to the contract's 09:00; the Week 11 explanation panel only gets what the
                      checker decided and is hidden when the request could not be read.
index.css             Narrow-screen padding and the reason-code and message lines.
checker.test.ts (new) 19 tests: T1-T8 by their IDs, the boundaries of SC1-SC4, hostile input for SC6, and validation on its own.
Limitations: the page keeps the Week 11 rooms; a real clock is not used (now is an input); the explanation is still a mock.
No test result is claimed here: the numbers are in sections 4.2 and 6.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/validation.ts` (new) | input parsing and the invalid_time messages | accept | Pure, no bookings; the hostile inputs of section 8 all end in `invalid_time` |
| `app/src/checker.ts` (new) | composes validation and the rules into the contract output | accept | Contains no rule of its own; the rules are `evaluateBooking` from Week 11 |
| `app/src/booking.ts` | nothing | accept (unchanged) | A change to a booking rule that is not in README 3.3 would be a reject; the 23 Week 8 tests and the F1 tests still pass |
| `app/src/data/rooms.ts` | A-101 bookings replaced by B1 and B2 | accept | It is the fixed data of README 3.1, data not a rule |
| `app/src/components/AvailabilityForm.tsx` | start + duration instead of start + end | modify | Text inputs on purpose (the checker validates, SC6); `noValidate` so the browser does not decide |
| `app/src/components/ResultPanel.tsx` | shows isAvailable, reasonCode and message | accept | Plain text, no `innerHTML` |
| `app/src/App.tsx` | calls `checkRequest`, default clock 09:00 | accept | The Explain panel only reads the decision, as in Week 11 |
| `app/src/index.css` | narrow-screen padding, two small styles | accept | Styling only |
| `app/src/checker.test.ts` (new) | 19 tests | accept | T1-T8 carry their IDs in the titles; a mutation of `>` and `<` in booking.ts made them fail (checked) |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

`evidence/code-desktop.png` shows the page at 1000 px after T1 (11:30, 60 min): Available, `reasonCode: available`, "Room A-101 is available 11:30-12:30.", with B1 and B2 listed next to the form. `evidence/code-narrow.png` shows 390 px (a phone) after T2 (10:30, 60 min): one column, the fields stacked, Unavailable, `overlap`, "Overlaps the booking 10:00-11:00.". Nothing scrolls sideways (checked: `scrollWidth` is not larger than `clientWidth`). The only change for phone width was a smaller page padding; the Week 11 media query already stacked the columns and the fields.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets (a sheet with formulas, no script) |
| Plan (must be a free one: say so) | free (a personal Google account). I have not yet confirmed this in my own account: the file was prepared outside Google Sheets |
| Built-in AI used (`no`, or `yes` and for what) | no (Gemini in Sheets was not used). The .xlsx was generated by Claude Code, see AI_USAGE.md |
| Export (what is in `lowcode/`) | `lowcode/smart-campus-checker.xlsx` (the sheet), `lowcode/formulas.md` (every formula), `lowcode/README.md` |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | `Check!B3`, a plain-text cell (HH:MM typed as text) |
| Duration control | `Check!B4`, a plain-text cell |
| Room-status control | `Check!B5`, drop-down yes / no (data validation) |
| Current-time control | `Check!B6`, plain text, 09:00 |
| Bookings data (where B1 and B2 live) | sheet `Bookings`: B1 10:00-11:00 in row 2, B2 14:00-15:00 in row 3; `D` and `E` turn the times into minutes |
| Availability workflow (the rules, in order) | helper cells `B14:B18` (startMin, nowMin, durNum, endMin, overlapCount), then `B10` reasonCode as one nested IF in the order invalid_time, past_time, too_long, room_blocked, overlap, available; `B9` and `B11` read `B10` |
| Expressions or scripts (paste each one) | `B9`: `=B10="available"`. The other seven are pasted below the table (and in `lowcode/formulas.md`) |

The formulas, as typed in the sheet:

`Check!B14` (startMin)

```text
=IFERROR(IF(AND(LEN(B3)=5,MID(B3,3,1)=":",ISERROR(FIND("-",B3)),ISERROR(FIND("+",B3)),VALUE(LEFT(B3,2))<24,VALUE(RIGHT(B3,2))<60),VALUE(LEFT(B3,2))*60+VALUE(RIGHT(B3,2)),""),"")
```

`Check!B15` (nowMin)

```text
=IFERROR(IF(AND(LEN(B6)=5,MID(B6,3,1)=":",ISERROR(FIND("-",B6)),ISERROR(FIND("+",B6)),VALUE(LEFT(B6,2))<24,VALUE(RIGHT(B6,2))<60),VALUE(LEFT(B6,2))*60+VALUE(RIGHT(B6,2)),""),"")
```

`Check!B16` (durNum)

```text
=IFERROR(IF(ISNUMBER(B4),B4,IF(ISERROR(FIND("e",LOWER(B4))),VALUE(TRIM(B4)),"")),"")
```

`Check!B17` (endMin)

```text
=IF(OR(B14="",B16=""),"",B14+B16)
```

`Check!B18` (overlapCount)

```text
=IF(B17="","",SUMPRODUCT((B14<Bookings!$E$2:$E$3)*(B17>Bookings!$D$2:$D$3)))
```

`Check!B10` (reasonCode)

```text
=IF(OR(B14="",B15="",B16=""),"invalid_time",IF(OR(B16<>INT(B16),B16<=0,B17>1440),"invalid_time",IF(B14<=B15,"past_time",IF(B16>120,"too_long",IF(B5="yes","room_blocked",IF(B18>0,"overlap","available"))))))
```

`Check!B11` (message)

```text
=IF(B10="available","Room A-101 is available "&TEXT(INT(B14/60),"00")&":"&TEXT(MOD(B14,60),"00")&"-"&TEXT(INT(B17/60),"00")&":"&TEXT(MOD(B17,60),"00")&".",IF(B10="past_time","Choose a start time later than now.",IF(B10="too_long","A booking can last at most 120 minutes.",IF(B10="room_blocked","Room A-101 is blocked.",IF(B10="overlap","Overlaps the booking "&IF(AND(B14<Bookings!$E$2,B17>Bookings!$D$2),Bookings!$B$2&"-"&Bookings!$C$2,Bookings!$B$3&"-"&Bookings!$C$3)&".",IF(OR(B14="",B15=""),"Enter the time as HH:MM, for example 11:30.",IF(B16="","Enter a duration from 1 to 120 minutes.",IF(OR(B16<>INT(B16),B16<=0),"Enter a duration from 1 to 120 minutes.","The booking would end after 24:00. Choose an earlier start or a shorter duration.")))))))))
```

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| Tests that run on every change (the deck asks for tests) | none: a sheet has no test runner. I run T1-T8 by hand and write the result in section 6 |
| Rules apart from the display | `B10` is the rule and `B9`-`B11` the display, but all sit on one sheet; there are no files to point at, only cells |
| Readable review of a change | the .xlsx is a binary file in git, so a changed formula does not show in a diff; Google's version history has to be used instead |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

Nearly everything about the builder itself is not real yet:

- The sheet was **not built in Google Sheets**. Claude Code generated it as an `.xlsx` file (with openpyxl) and evaluated the formulas in **LibreOffice Calc 24.2, headless**. LibreOffice is not the builder, and Google Sheets may differ on a formula.
- `evidence/lowcode-libreoffice-T1.png` and `-T2.png` are LibreOffice renderings, **not** Google Sheets screenshots.
- The free-plan facts, the sharing settings and the version history of section 8 and 7.3 were not looked at in a real account.
- The verdicts of the low-code side in section 6 are therefore `NOT RUN`, not `PASS`. The LibreOffice results are written next to them as a pre-check.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available, available, "Room A-101 is available 11:30-12:30." | PASS | Pre-check in LibreOffice Calc: TRUE, available. Not run in Google Sheets | NOT RUN |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable, overlap, "Overlaps the booking 10:00-11:00." | PASS | Pre-check in LibreOffice Calc: FALSE, overlap. Not run in Google Sheets | NOT RUN |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable, room_blocked, "Room A-101 is blocked." | PASS | Pre-check in LibreOffice Calc: FALSE, room_blocked. Not run in Google Sheets | NOT RUN |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable, invalid_time, "Enter a duration from 1 to 120 minutes." | PASS | Pre-check in LibreOffice Calc: FALSE, invalid_time. Not run in Google Sheets | NOT RUN |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable, too_long, "A booking can last at most 120 minutes." | PASS | Pre-check in LibreOffice Calc: FALSE, too_long. Not run in Google Sheets | NOT RUN |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable, past_time, "Choose a start time later than now." | PASS | Pre-check in LibreOffice Calc: FALSE, past_time. Not run in Google Sheets | NOT RUN |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available, available, "Room A-101 is available 13:00-14:00." | PASS | Pre-check in LibreOffice Calc: TRUE, available. Not run in Google Sheets | NOT RUN |
| T8 | run T1-T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | after T1-T7 the page still lists exactly 10:00-11:00 B1 and 14:00-15:00 B2; the unit test compares the bookings as JSON before and after: unchanged | PASS | Pre-check in LibreOffice Calc: the Bookings sheet was identical in all 19 runs (formulas only read it). Not run in Google Sheets | NOT RUN |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | not timed | not timed |
| Implementation | not timed | not timed |
| Debugging | not timed | not timed |
| Testing | not timed | not timed |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 0/8 in Google Sheets (not run); 8/8 in the LibreOffice pre-check |
| Unresolved defects (a number) | 0 | 0 known (pre-check only) |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | a git diff and the pull request; 71 tests and the T1-T8 cases catch a changed rule | Google Sheets version history (who changed which cell); the .xlsx kept here is a binary file, so a diff shows nothing |
| How it is exported | it is the repository: `week-12/app` builds with `npm run build` | File > Download > .xlsx (the file in `lowcode/`); the formulas also written out in `formulas.md` |
| How it is version-controlled | git: one commit per step of this lab | the xlsx is committed as a blob; inside Google Sheets only its own version history |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| The code build has 71 automated tests (52 + 19) and 8 of them carry the IDs T1-T8; the sheet has 0 automated tests and its 19 cases were run by a script that edited the inputs and recalculated it in LibreOffice | measured |
| The first version of the sheet had one closing parenthesis too many in the message formula: every message showed `#VALUE!` while the codes were right, and the first LibreOffice run showed it (the code build's first run of its 19 tests passed) | measured |
| I did not time any phase, so I cannot say which build was faster; the setup and implementation minutes are not measured | measured |
| The reasonCode formula (one nested IF, 21 parentheses in the message formula) is harder for me to read than `availabilityReason` in booking.ts | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | typed `abc`, `-5`, `1.5`, an empty duration and `<img src=x onerror=alert(1)>` as the duration, the img payload and `25:99` as the start, in the running page (Playwright, own browser); the same inputs in the sheet through LibreOffice (`evidence/lowcode-libreoffice-run.txt`). Searched `src/` for `innerHTML`, `eval`, `dangerouslySetInnerHTML` | ok | n/a | Code: every one gave `invalid_time` with a fixed message, no dialog opened, 0 `img` elements in the result, no `innerHTML` in `src/` (the run is saved in `evidence/code-ui-run.txt`). Low-code: the same inputs gave `invalid_time` in LibreOffice, but how Google Sheets shows the cell is not checked yet |
| Permissions and public sharing | who can open or edit each build | n/a | n/a | Code: it runs on my computer and nothing is hosted or shared, so nobody can open it. Low-code: no Google account was used; once it is imported its sharing must be `Restricted`, and "anyone with the link" would be an issue. To be checked |
| Secrets | searched `app/` for `.env`, keys, tokens, `VITE_` variables, `process.env`; opened the .xlsx formulas | ok | ok | Code: no key anywhere (check A2 passes), the Week 11 explanation feature is a mock. Low-code: the file holds formulas only, no script, no key; the screenshots show no secret |
| Connector access | searched for network calls (`fetch`, `XMLHttpRequest`); looked for connectors in the sheet | ok | ok | Code: none, no network call in `src/`. Low-code: no connector, import range, add-on or Apps Script in the file; the only data is the `Bookings` sheet |
| Dependency and platform updates (SCA) | `npm audit` on the code build; who patches the builder | n/a | n/a | Code: `npm audit` was not run, the sandbox had no network; dependencies are react, react-dom, vite, vitest, typescript and two type packages, and I have to run `npm audit` myself. Low-code: Google patches Google Sheets; the file has no add-ons for me to update |
| Safe manual runtime checks (DAST) | the hostile inputs above, typed into my own running builds only | ok | n/a | Code: see the first row, 7 hostile inputs, no alert fired, no page error. Low-code: 5 of them evaluated in LibreOffice only; to be repeated in Google Sheets |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 0/8 in Google Sheets (not run); 8/8 in the LibreOffice pre-check | Section 6: code 8/8 PASS (page run and 19 tests); the low-code side is NOT RUN, so no PASS is counted |
| Build and repair time | not timed | not timed | Section 7.1: no phase was timed on either side, so no minutes are given and no speed claim is made |
| Customization | any rule, field or screen can be changed in TypeScript, and a change is tested | limited to cells, formulas and the drop-down; no tests, no separate files for rules and display | Sections 4.1 and 5.3: three files against one sheet; 5.3 lists three things the sheet cannot do |
| Security controls | plain-text output, validation in its own file, no key, no network call; `npm audit` not run | formulas only, no script or connector in the file; sharing and add-ons not checked in an account | Section 8: code ok on 4 rows, n/a on 2; low-code ok on 2 rows (file only), n/a on 4 |
| Versioning / portability | git history, text diffs, `npm run build`; needs Node and npm | the .xlsx is a binary blob in git (no readable diff); Sheets version history; opens in any spreadsheet program | Section 7.3 |
| Ongoing cost | free tools (Node, Vite, Vitest); no hosting is used here; maintenance is my own time | free plan; its limits and any later paid feature were not looked at | Section 7.4: no minutes were measured, and the free-plan limits were not read |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(Only two things differ from what was sent, so that the report keeps its headings: the three-backtick fences of the contract text are shown as ~~~, and lines that began with # are indented by two spaces. The first paragraph is the deck's prompt, as written.)

Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.

CONTRACT (same for both builds)
  ### 3.1 The fixed data

~~~text
Room:            Room A-101 (fictional)
Bookings:        B1 10:00-11:00    B2 14:00-15:00     (the same day as the request)
Current time:    09:00 for every test case (an input on the page, so the tests do not depend
                 on the clock)
Room status:     blocked = no, unless a case says yes
~~~

Your Week 10–11 page already has B1 and a current-time field. **Add B2.** It makes T7 possible.

  ### 3.2 Inputs and outputs (deck slide 24)

| Field | Direction | Type and allowed values |
| --- | --- | --- |
| `start` | input | a time `HH:MM`, the same day |
| `durationMinutes` | input | a whole number of minutes |
| `roomBlocked` | input | yes / no |
| `now` | input | a time `HH:MM` (09:00 in the tests) |
| `bookings` | input | the fixed list of §3.1, never changed by a check |
| `isAvailable` | output | true / false |
| `reasonCode` | output | one of the six codes below |
| `message` | output | the sentence the student sees |

Keep the field names and the codes **spelled exactly as here** in both builds, even where a builder
or a language would rename them. A renamed code is a different contract.

  ### 3.3 The rules, in this order, and the six reason codes

These are Week 11's codes, with the request given as a start and a duration (end = start + duration):

| Order | Rule | `reasonCode` | Example `message` |
| --- | --- | --- | --- |
| 1 | the duration is not a whole number, or is 0 or less, or the end is after 24:00 | `invalid_time` | Enter a duration from 1 to 120 minutes. |
| 2 | the start is not after the current time | `past_time` | Choose a start time later than now. |
| 3 | the duration is more than 120 minutes | `too_long` | A booking can last at most 120 minutes. |
| 4 | the room is blocked | `room_blocked` | Room A-101 is blocked. |
| 5 | it overlaps a booking: `start < booking.end` and `end > booking.start` | `overlap` | Overlaps the booking 10:00-11:00. |
| 6 | none of the above | `available` | Room A-101 is available 11:30-12:30. |

The messages are examples: word yours as you like, but they must be clear (SC6). The codes and the
order are fixed. A booking that only **touches** another one (ends at 14:00 when B2 starts at
14:00) does not overlap.

  ### 3.4 The shared acceptance criteria (deck slide 13)

The deck numbers these AC1–AC6. Your project's suite already uses AC1–AC6 for Week 10's contract,
in a different order, so this lab calls the shared criteria **SC1–SC6**. The text is the deck's:

~~~text
SC1 Start time must be in the future.
SC2 Duration must be greater than zero and at most 120 minutes.
SC3 Overlapping bookings are unavailable.
SC4 Blocked room is unavailable.
SC5 Display a clear decision without changing existing bookings.
SC6 Invalid input receives understandable feedback.
~~~

  ### 3.5 The eight cases (deck slide 27)

Every case uses the fixed data of §3.1 (now 09:00, B1 and B2, not blocked unless stated):

| ID | Case | Input | Expected |
| --- | --- | --- | --- |
| T1 | valid free interval | 11:30, 60 min | Available · `available` |
| T2 | overlap with an existing booking | 10:30, 60 min | Unavailable · `overlap` |
| T3 | blocked room | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` |
| T4 | duration = 0 | 11:30, 0 min | validation error · `invalid_time` |
| T5 | duration = 121 minutes | 11:30, 121 min | validation error · `too_long` |
| T6 | past start time | 08:00, 30 min | validation error · `past_time` |
| T7 | adjacent, non-overlapping interval | 13:00, 60 min (ends when B2 starts) | Available · `available` |
| T8 | booking data unchanged after checks | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` |

Copy the **Input** and **Expected** columns into §6 of the worksheet **before you build anything**
(deck slide 24: "prepare a common set of test inputs before implementation"). The checker compares
your expected column with this table.

WHAT EACH BUILD IS
Code-based: TypeScript, React 18 + Vite, Vitest; files validation.ts, checker.ts, booking.ts (rules, unchanged from Week 11), components/ResultPanel.tsx and AvailabilityForm.tsx. Low-code: a Google Sheets sheet (free plan) with formulas only, in lowcode/smart-campus-checker.xlsx.

TEST RESULTS (section 6)
  ## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available, available, "Room A-101 is available 11:30-12:30." | PASS | Pre-check in LibreOffice Calc: TRUE, available. Not run in Google Sheets | NOT RUN |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable, overlap, "Overlaps the booking 10:00-11:00." | PASS | Pre-check in LibreOffice Calc: FALSE, overlap. Not run in Google Sheets | NOT RUN |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable, room_blocked, "Room A-101 is blocked." | PASS | Pre-check in LibreOffice Calc: FALSE, room_blocked. Not run in Google Sheets | NOT RUN |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable, invalid_time, "Enter a duration from 1 to 120 minutes." | PASS | Pre-check in LibreOffice Calc: FALSE, invalid_time. Not run in Google Sheets | NOT RUN |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable, too_long, "A booking can last at most 120 minutes." | PASS | Pre-check in LibreOffice Calc: FALSE, too_long. Not run in Google Sheets | NOT RUN |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable, past_time, "Choose a start time later than now." | PASS | Pre-check in LibreOffice Calc: FALSE, past_time. Not run in Google Sheets | NOT RUN |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available, available, "Room A-101 is available 13:00-14:00." | PASS | Pre-check in LibreOffice Calc: TRUE, available. Not run in Google Sheets | NOT RUN |
| T8 | run T1-T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | after T1-T7 the page still lists exactly 10:00-11:00 B1 and 14:00-15:00 B2; the unit test compares the bookings as JSON before and after: unchanged | PASS | Pre-check in LibreOffice Calc: the Bookings sheet was identical in all 19 runs (formulas only read it). Not run in Google Sheets | NOT RUN |

---

EFFORT (section 7)
  ## 7. Task 6 — the engineering effort

  ### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | not timed | not timed |
| Implementation | not timed | not timed |
| Debugging | not timed | not timed |
| Testing | not timed | not timed |

  ### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 0/8 in Google Sheets (not run); 8/8 in the LibreOffice pre-check |
| Unresolved defects (a number) | 0 | 0 known (pre-check only) |

  ### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | a git diff and the pull request; 71 tests and the T1-T8 cases catch a changed rule | Google Sheets version history (who changed which cell); the .xlsx kept here is a binary file, so a diff shows nothing |
| How it is exported | it is the repository: `week-12/app` builds with `npm run build` | File > Download > .xlsx (the file in `lowcode/`); the formulas also written out in `formulas.md` |
| How it is version-controlled | git: one commit per step of this lab | the xlsx is committed as a blob; inside Google Sheets only its own version history |

  ### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| The code build has 71 automated tests (52 + 19) and 8 of them carry the IDs T1-T8; the sheet has 0 automated tests and its 19 cases were run by a script that edited the inputs and recalculated it in LibreOffice | measured |
| The first version of the sheet had one closing parenthesis too many in the message formula: every message showed `#VALUE!` while the codes were right, and the first LibreOffice run showed it (the code build's first run of its 19 tests passed) | measured |
| I did not time any phase, so I cannot say which build was faster; the setup and implementation minutes are not measured | measured |
| The reasonCode formula (one nested IF, 21 parentheses in the message formula) is harder for me to read than `availabilityReason` in booking.ts | impression |

---

SECURITY CHECKLIST (section 8)
  ## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | typed `abc`, `-5`, `1.5`, an empty duration and `<img src=x onerror=alert(1)>` as the duration, the img payload and `25:99` as the start, in the running page (Playwright, own browser); the same inputs in the sheet through LibreOffice (`evidence/lowcode-libreoffice-run.txt`). Searched `src/` for `innerHTML`, `eval`, `dangerouslySetInnerHTML` | ok | n/a | Code: every one gave `invalid_time` with a fixed message, no dialog opened, 0 `img` elements in the result, no `innerHTML` in `src/` (the run is saved in `evidence/code-ui-run.txt`). Low-code: the same inputs gave `invalid_time` in LibreOffice, but how Google Sheets shows the cell is not checked yet |
| Permissions and public sharing | who can open or edit each build | n/a | n/a | Code: it runs on my computer and nothing is hosted or shared, so nobody can open it. Low-code: no Google account was used; once it is imported its sharing must be `Restricted`, and "anyone with the link" would be an issue. To be checked |
| Secrets | searched `app/` for `.env`, keys, tokens, `VITE_` variables, `process.env`; opened the .xlsx formulas | ok | ok | Code: no key anywhere (check A2 passes), the Week 11 explanation feature is a mock. Low-code: the file holds formulas only, no script, no key; the screenshots show no secret |
| Connector access | searched for network calls (`fetch`, `XMLHttpRequest`); looked for connectors in the sheet | ok | ok | Code: none, no network call in `src/`. Low-code: no connector, import range, add-on or Apps Script in the file; the only data is the `Bookings` sheet |
| Dependency and platform updates (SCA) | `npm audit` on the code build; who patches the builder | n/a | n/a | Code: `npm audit` was not run, the sandbox had no network; dependencies are react, react-dom, vite, vitest, typescript and two type packages, and I have to run `npm audit` myself. Low-code: Google patches Google Sheets; the file has no add-ons for me to update |
| Safe manual runtime checks (DAST) | the hostile inputs above, typed into my own running builds only | ok | n/a | Code: see the first row, 7 hostile inputs, no alert fired, no page error. Low-code: 5 of them evaluated in LibreOffice only; to be repeated in Google Sheets |

**Only my own builds and my own account were tested:** yes

---

LOW-CODE LIMITS (5.3, 5.4)
  ### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| Tests that run on every change (the deck asks for tests) | none: a sheet has no test runner. I run T1-T8 by hand and write the result in section 6 |
| Rules apart from the display | `B10` is the rule and `B9`-`B11` the display, but all sit on one sheet; there are no files to point at, only cells |
| Readable review of a change | the .xlsx is a binary file in git, so a changed formula does not show in a diff; Google's version history has to be used instead |

  ### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

Nearly everything about the builder itself is not real yet:

- The sheet was **not built in Google Sheets**. Claude Code generated it as an `.xlsx` file (with openpyxl) and evaluated the formulas in **LibreOffice Calc 24.2, headless**. LibreOffice is not the builder, and Google Sheets may differ on a formula.
- `evidence/lowcode-libreoffice-T1.png` and `-T2.png` are LibreOffice renderings, **not** Google Sheets screenshots.
- The free-plan facts, the sharing settings and the version history of section 8 and 7.3 were not looked at in a real account.
- The verdicts of the low-code side in section 6 are therefore `NOT RUN`, not `PASS`. The LibreOffice results are written next to them as a pre-check.
```

The answer, unedited:

```text
(Same two changes: headings indented by two spaces.)

  # Code-based vs low-code build: comparison against the same contract and tests

  ## Bottom line

The evidence supports the code-based build on correctness and maintainability, but only for the local environment. It does not support a verdict on the low-code build. Nothing was run in Google Sheets, so the low-code results describe a LibreOffice-evaluated `.xlsx` generated by a script (openpyxl). That is not a low-code platform build. Cost and speed are not measured for either build. Neither build is shown to be secure on the platform it would run on.

  ## Comparison

| Dimension | Code-based (TS/React/Vite/Vitest) | Low-code (Sheets formulas) | What the evidence supports |
|---|---|---|---|
| Correctness | T1-T8 PASS in the page. 71 automated tests, 8 carrying T1-T8 IDs. T8 compares the bookings as JSON before and after. | Pre-check in LibreOffice only: 8/8 across 19 runs. Google Sheets verdicts are `NOT RUN`. | The code build is verified locally. The sheet is verified only on a different engine, so it is unverified for its target. |
| Maintainability | Typed rules in `booking.ts`, separate from the UI. Changes are reviewed by git diff and the tests. | No tests. The rule and the display share one sheet. A change to the `.xlsx` shows nothing in a diff. One nested IF with 21 parentheses in the message formula. Version history is the only review route and was not inspected. | The code build is better supported. The readability claim is a single-author impression, and that person also wrote both builds. |
| Portability | Repo plus `npm run build`. It needs Node and the dependency chain. Nothing was deployed. | A single file, but formula semantics (time arithmetic, text vs time values, locale) differ between engines. Only one engine was tested. | Neither claim is verified beyond one environment. The sheet's portability is the weaker claim, because the target engine was never run. |
| Cost | Not measured. | Not measured. Free-plan limits were not looked at. | No cost conclusion is possible. Every phase is "not timed". |
| Security | Local checks only: 7 hostile inputs, no `innerHTML`, `eval` or `dangerouslySetInnerHTML`, no network calls, no secrets. `npm audit` was not run. | Formula-level checks in LibreOffice. Sharing, add-ons, Apps Script and account permissions were not checked. | The code build is "no issues found locally", not "secure". The sheet is "not assessed" at the platform level. |

  ## Unsupported assumptions

1. **LibreOffice results transfer to Google Sheets.** This is the central assumption. The worksheet itself marks these results as a pre-check.
2. **A generated `.xlsx` represents a low-code build.** It tells us nothing about the builder's workflow, limits, or the review and permission model. Section 5.3 "what the builder cannot implement" was answered without using the builder.
3. **"0 known unresolved defects" for the sheet.** Without a Google Sheets run, this is an absence of testing, not an absence of defects.
4. **§7.2 "0/8 in Google Sheets".** 0/8 reads as eight failures. The honest value is "not run".
5. **"n/a" in the security table.** For the low-code side, input validation and DAST are marked `n/a`, but the evidence says they were partly tested in LibreOffice and still need repeating. `n/a` hides "not verified". The same applies to the code build's SCA row: `npm audit` was not run, so "n/a" there means "unknown", not "not applicable".
6. **"Secrets: ok" and "Connector access: ok" for the sheet.** They rest on inspecting a file that was never imported. After import, an owner can add Apps Script, add-ons or `IMPORTRANGE`, and sharing can change.
7. **Rule 1 covers invalid start times.** The contract text lists only the duration and the end after 24:00. The security row expects `invalid_time` for a start of `25:99`. That extends the contract, and neither build's behaviour here is specified.
8. **"validation error" means `isAvailable` is false.** The code build's observed `Unavailable` for T4-T6 is consistent with this, but the contract does not say so.
9. **The 8 cases cover the rules.** They never test rule order (for example, blocked together with duration 0, or a past start together with a duration over 120). They also never test the 24:00 boundary or `end == booking.start` from the other side (a start equal to a booking's end).
10. **The 19 sheet cases and the 19 code tests are the same cases.** The worksheet does not say so. If they differ, "identical tests" holds only for T1-T8.
11. **"Both builds use the same rules."** The code build's rules are described as unchanged from Week 11. The sheet's formulas were written separately, so equivalence is shown only by the cases run.

  ## Risks and the evidence needed to verify each

| # | Risk | Observable evidence needed |
|---|---|---|
| 1 | Formulas behave differently in Google Sheets, for example time handling, text vs time input, or a locale-dependent decimal. | Import the `.xlsx` into a real account. Screenshot T1-T8 with the input cells and the outputs `isAvailable`, `reasonCode` and `message`. Record the Sheets locale and the cell formats. |
| 2 | Floating-point time arithmetic breaks the adjacency rule (T7). The sheet stores times as fractions of a day, so `13:00 + 60 min` may not compare exactly equal to `14:00`. | Run in Sheets: 13:00/60 (must be available), 13:00/61 (must overlap), 13:01/59, and a start equal to B1's end (11:00). Do the same for all booking edges. Compare with the code build's output. |
| 3 | The rule order differs between the builds. | A table of combined-fault inputs (blocked and 0 min, past and 121 min, overlap and blocked, end over 24:00 and overlap) with expected codes from §3.3 and observed codes from both builds. |
| 4 | Non-integer or empty durations, and a duration of the text `abc`, are handled differently. | Run `abc`, `-5`, `1.5`, empty, `1e2` and ` 60 ` in Sheets. Compare with the code build's results. |
| 5 | Message text is misleading. For an end after 24:00 the `invalid_time` message says "Enter a duration from 1 to 120", which does not explain the real fault (SC6). | The observed message for 23:30/60 in both builds, and a reviewer judgement on whether it is clear. |
| 6 | Hostile-input output handling in Sheets is unverified. | Paste the img payload and `25:99` in Sheets. Show that the cell renders text only and that the formulas return `invalid_time`. A screenshot of the rendered result and the cell contents. |
| 7 | The sheet is shared more widely than intended. | A screenshot of the Share dialog (general access `Restricted`, named editors), plus the sheet's version history showing who edited what. Check viewer vs editor roles. A viewer-protection setting on the `Bookings` range supports SC5. |
| 8 | The bookings can be edited, which breaks SC5 for the sheet. T8 was shown only because the formulas read the sheet. Nothing prevents a person from editing the `Bookings` cells. | A protected-range setting on `Bookings`. Edit it as a non-owner and show the edit is refused. |
| 9 | A script or add-on is added later. | The Extensions menu showing no Apps Script project, and the OAuth/third-party access page for the account. |
| 10 | Dependency vulnerabilities in the code build (react, react-dom, vite, vitest, typescript). | The output of `npm audit` with a lockfile, the date it was run, and any high or critical findings with fixes. Also `npm ls` for the resolved versions. |
| 11 | `formulas.md` drifts from the `.xlsx` formulas. | A script that extracts the formulas from the file and diffs them against `formulas.md`. |
| 12 | The code build's test claims are not reproducible. | The raw output of the test run showing 71 passed, with the T1-T8 IDs listed, and the commit hash it was run on. |
| 13 | Cost differs from the assumptions. | Timed phases (setup, implementation, debugging, testing) for both builds, plus an itemised list of recurring costs: hosting and CI for code, seats and plan limits for the sheet. Until then, no cost or speed claim should be made. |
| 14 | A future real LLM call in the code build (the Week 11 explanation is a mock) introduces a key or a network path. | A repeat of the secret and network search after the mock is replaced, showing where the key lives (server-side, not a `VITE_` variable). |

  ## Corrections to the worksheet as written

- Replace "0/8 in Google Sheets" with "not run".
- Replace "0 known" defects for the sheet with "not tested on the target platform".
- Change `n/a` to `not verified` wherever work was only partly done (low-code input validation and DAST, code SCA).
- Mark the low-code Secrets and Connector rows `not verified` until they are checked on the imported file in an account.
- State whether the 19 sheet cases and the 19 code tests are the same set.
- Keep the "I cannot say which was faster" line. It is the accurate conclusion on effort.
- Do not describe the low-code build as secure or insecure on the platform. The evidence covers the formulas only.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| "Floating-point time arithmetic breaks the adjacency rule (T7): the sheet stores times as fractions of a day, so 13:00 + 60 min may not equal 14:00." | Read `Check!B14` and `B16` in `formulas.md`: the sheet keeps the times as text and works in whole minutes (`VALUE(LEFT(..))*60+VALUE(RIGHT(..))`), no fractions of a day. T7 and the touching cases X8 (11:00, 60) and X9 (15:00, 30) gave `available` in the LibreOffice run. It may still happen in an engine that reads the cell as a time, which I did not run | unsupported |
| "For an end after 24:00 the `invalid_time` message says 'Enter a duration from 1 to 120', which does not explain the real fault." | Ran `checkRequest` for 23:30, 60 min: `invalid_time`, "The booking would end after 24:00. Choose an earlier start or a shorter duration."; the sheet's case X7 gave the same text. The message it describes is only used for a duration of 0 or less, or not a number | unsupported |
| "71 automated tests, 8 carrying the T1-T8 IDs" (and the page passes T1-T8) | `grep -c "test('" src/*.test.ts` gives 23 + 19 + 29 = 71, and `grep -c "test('T[1-8] " src/checker.test.ts` gives 8; the page run of T1-T7 and T8 is in section 6. The numbers come from the stand-in runner, so the real `npx vitest run` is still to be compared | confirmed |
| "The 8 cases never test rule order or the 24:00 boundary." | Read T1-T8 in README 3.5: none combines two faults and none ends near 24:00. My own extra tests do (`SC4 and the order`, `SC2: an end after 24:00 ...`) on the code side; on the sheet only X7 and X12 do, in LibreOffice | confirmed |
| "Nothing prevents a person from editing the `Bookings` cells, which breaks SC5 for the sheet; a protected range is needed." | The file has no protection set (I made it), and T8 only holds because the formulas never write to it. I did not try a protected range or a second user in Google Sheets | plausible |
| "LibreOffice results do not transfer to Google Sheets (time handling, locale, text vs time cells)." | Not shown either way: the sheet was never opened in Google Sheets. The cells are plain text and the formulas use only functions both programs have, but that is not a test | plausible |

### 9.4 My recommendation

**Recommended:** code-based

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

I recommend the code-based build for this feature. Section 6 gives it 8/8 and the sheet 0/8 confirmed (8/8 only in LibreOffice, never in Google Sheets), and the code has 71 automated tests with T1-T8 inside them against none for the sheet. A change to a rule shows in a git diff for the code but not in the binary .xlsx. The sheet's only possible edge is speed, and I did not time either build, so section 7 gives me no number to back it.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L7 | Section 7.1 has no minutes: I did not time any phase of either build, and minutes reconstructed afterwards would be guesses. They have to be timed when I do the Google Sheets build, and I will say so rather than invent them |
| L12 | Section 10 is empty: the reflection has to be in my own words, without the assistant |

**Not hidden by a passing check.** The checker passes the sections about the low-code build, but the low-code side was **not run in Google Sheets**: its eight verdicts in section 6 are `NOT RUN`, its numbers come from LibreOffice Calc, and the builder facts of sections 5 and 8 (free plan, sharing, version history) are still unchecked. The code-based tests ran in a stand-in runner, not in Vitest. The AI's answer pointed out that "0/8" for the sheet means "not run", not "eight failures", and that an `n/a` in section 8 that says "to be checked" means "not verified": read them that way.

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
