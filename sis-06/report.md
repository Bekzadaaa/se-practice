# SIS #06 — Report

**Name:** Sultan Bekzada (24B032035)
**Group:** Monday 16:00-19:00
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | ClubSeats - students reserve seats for fictional student-club events |
| The feature (one line) | Reserve 1-4 seats for an event: validate the request, refuse closed, full or duplicate requests, show the seats left |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | Python 3.12, standard library only (http.server for the page, unittest for the tests) |
| Low-code platform and plan | Google Sheets (free Google account), a sheet with formulas; the same .xlsx is recalculated in LibreOffice Calc 7 (free) to run the cases |
| Assistant (tool) | Claude (claude.ai, Claude Code cloud session) |
| Exact model (with its version, or `not displayed`) | Claude Opus 5.5 (claude-opus-5-5) |
| Environment (OS, browser, editor, runtime versions) | Linux sandbox of the Claude Code session (Ubuntu), Python 3.12, headless Chromium (Playwright) for the screenshots, LibreOffice Calc (headless) for the sheet |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

ClubSeats is for students of a university club fair who want a place at a club event, and for the
club organiser who must not overbook the room. Today the organiser collects seat requests in a chat:
people ask twice, ask for ten seats for friends, or ask for an event that was cancelled, and the
organiser counts the seats left by hand and makes mistakes.

The feature is one operation: reserve seats. A student enters a request ID (the code printed on
their club card, fictional), an event code and a number of seats. The application checks the
request and answers with one status code, a plain message and the seats left for that event.
A request is confirmed only if the ID is 1-20 letters, digits or hyphens, the seats are a whole
number from 1 to 4, the event exists and is open, the same request ID was not confirmed before,
and enough seats are left. A confirmed request lowers the seats left; any other answer changes
nothing.

In scope: three fictional events (E1 open with 10 seats left, E2 open but full, E3 closed), the
seven status codes, the messages, and repeated submissions. Out of scope: accounts and login,
cancelling a reservation, payments, e-mail, real names or student records, and storing data after
the program stops (the data lives in memory or in the sheet).

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A valid request (R1, E1, 2 seats) shows `confirmed`, "Reserved 2 seat(s) for E1. Seats left: 8." and E1's seats left drop from 10 to 8 | normal | T1, T2: run the request, read the status, the message and the seats left |
| AC2 | Seats that are not a whole number from 1 to 4 (0, 5, 2.5, "two") show `invalid_seats`, "Choose 1 to 4 seats (a whole number)." and the seats left do not change | invalid input | T3, T4: run 5 and "two", compare the seats left before and after |
| AC3 | A request ID that is empty, longer than 20 characters or has other characters than letters, digits and hyphens shows `invalid_request` and changes nothing | invalid input | T5: run "R 5!", read the status and the seats left |
| AC4 | Sending the same confirmed request ID again shows `duplicate`, "Request R1 is already confirmed. Nothing was changed." and the seats are not taken twice | normal | T6: send R1 a second time, compare the seats left |
| AC5 | A request for a closed event (E3) or for more seats than are left (E2 is full) fails with `event_closed` or `not_enough_seats`, a message that says what to do instead, and no seat is taken | failure | T7, T8: run both, read the message and the seats left |
| AC6 | An unknown event code (E9) shows `unknown_event`, "Unknown event code. Choose E1, E2 or E3." - never an error page or a crash | failure | T9: run it; on the page, check that the answer is a normal result card, not an error |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `request_id`: text, 1-20 characters, only A-Z, a-z, 0-9 and `-`; `event_code`: text, exactly `E1`, `E2` or `E3` (case-sensitive); `seats`: whole number 1-4 (typed as text on the page) |
| Outputs | `status`: one of `confirmed`, `invalid_request`, `invalid_seats`, `unknown_event`, `duplicate`, `event_closed`, `not_enough_seats`; `message`: one plain sentence; `seats_left`: the seats left for that event after the request (empty when the event is unknown or the input is invalid) |
| Rules | Checked in this order, the first that applies wins: 1 request ID shape -> `invalid_request`; 2 seats a whole number 1-4 -> `invalid_seats`; 3 event exists -> `unknown_event`; 4 request ID already confirmed -> `duplicate`; 5 event status is open -> `event_closed`; 6 seats <= seats left -> `not_enough_seats`; 7 otherwise `confirmed` and seats left -= seats. Only `confirmed` changes data. Sample data: E1 Robotics demo, capacity 30, 20 taken, open; E2 Chess night, capacity 12, 12 taken, open; E3 Hackathon briefing, capacity 40, 35 taken, closed |
| Error feedback | `invalid_request`: "Enter a request ID: 1-20 letters, digits or hyphens." `invalid_seats`: "Choose 1 to 4 seats (a whole number)." `unknown_event`: "Unknown event code. Choose E1, E2 or E3." `duplicate`: "Request <id> is already confirmed. Nothing was changed." `event_closed`: "Event E3 is closed. No seats can be reserved." `not_enough_seats`: "Only <n> seat(s) left for <event>. Choose fewer seats or another event." The input text is never put into the page as HTML |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | R1, E1, 2 (fresh data) | `confirmed`, "Reserved 2 seat(s) for E1. Seats left: 8.", seats left 8 |
| 2 | R2, E2, 1 (fresh data) | `not_enough_seats`, "Only 0 seat(s) left for E2. Choose fewer seats or another event.", seats left 0 |
| 3 | R3, E1, 7 (fresh data) | `invalid_seats`, "Choose 1 to 4 seats (a whole number).", seats left empty, E1 still 10 |
| 4 | R1, E3, 1 (fresh data) | `event_closed`, "Event E3 is closed. No seats can be reserved.", seats left 5 |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | | |
| Core logic | | |
| User-facing output | | |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
(paste here)
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

The cases run **in this order, as one session, starting from the sample data** (E1 10 seats left,
E2 0 left, E3 closed with 5 left), so T6 sees the R1 confirmed in T1. Expected = status - message -
seats left for the event after the request.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | R1, E1, 2 | confirmed - Reserved 2 seat(s) for E1. Seats left: 8. - left 8 | | | | |
| T2 | boundary | R2, E1, 4 (the largest allowed) | confirmed - Reserved 4 seat(s) for E1. Seats left: 4. - left 4 | | | | |
| T3 | boundary | R3, E1, 5 (one past the largest) | invalid_seats - Choose 1 to 4 seats (a whole number). - left empty (E1 stays 4) | | | | |
| T4 | invalid | R4, E1, two | invalid_seats - Choose 1 to 4 seats (a whole number). - left empty (E1 stays 4) | | | | |
| T5 | invalid | R 5!, E1, 1 | invalid_request - Enter a request ID: 1-20 letters, digits or hyphens. - left empty (E1 stays 4) | | | | |
| T6 | repeated | R1, E1, 2 (R1 sent a second time) | duplicate - Request R1 is already confirmed. Nothing was changed. - left 4 | | | | |
| T7 | error | R7, E3, 1 (E3 is closed) | event_closed - Event E3 is closed. No seats can be reserved. - left 5 | | | | |
| T8 | error | R8, E2, 1 (E2 is full) | not_enough_seats - Only 0 seat(s) left for E2. Choose fewer seats or another event. - left 0 | | | | |
| T9 | error | R9, E9, 1 (no such event) | unknown_event - Unknown event code. Choose E1, E2 or E3. - left empty | | | | |
| T10 | boundary | R10, E1, 0 (one below the smallest) | invalid_seats - Choose 1 to 4 seats (a whole number). - left empty (E1 stays 4) | | | | |
| T11 | boundary | R11, E1, 1 (the smallest allowed) | confirmed - Reserved 1 seat(s) for E1. Seats left: 3. - left 3 | | | | |
| T12 | boundary | R12, E1, 3 (exactly the seats left) | confirmed - Reserved 3 seat(s) for E1. Seats left: 0. - left 0 | | | | |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
