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
| Input validation | code/validate.py: validate_request | request ID shape, seats a whole ASCII number 1-4; returns a status or clean values; knows nothing about events |
| Core logic | code/logic.py: SeatBook.reserve | sample events, rules 3-7 in order (unknown, duplicate, closed, not enough, confirmed); only `confirmed` changes the data |
| User-facing output | code/output.py: as_text, page | the terminal line and the HTML page; every typed value goes through html.escape before it reaches HTML |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06/code
python app.py demo
python -m unittest -v
python app.py serve 8000
```

`python app.py demo` at commit b91a400 (before the review), real output:

```text
T1      'R1' E1    '2' -> confirmed         | Reserved 2 seat(s) for E1. Seats left: 8. | seats left: 8
T2      'R2' E1    '4' -> confirmed         | Reserved 4 seat(s) for E1. Seats left: 4. | seats left: 4
T3      'R3' E1    '5' -> invalid_seats     | Choose 1 to 4 seats (a whole number). | seats left: -
T4      'R4' E1  'two' -> invalid_seats     | Choose 1 to 4 seats (a whole number). | seats left: -
T5    'R 5!' E1    '1' -> invalid_request   | Enter a request ID: 1-20 letters, digits or hyphens. | seats left: -
T6      'R1' E1    '2' -> duplicate         | Request R1 is already confirmed. Nothing was changed. | seats left: 4
T7      'R7' E3    '1' -> event_closed      | Event E3 is closed. No seats can be reserved. | seats left: 5
T8      'R8' E2    '1' -> not_enough_seats  | Only 0 seat(s) left for E2. Choose fewer seats or another event. | seats left: 0
T9      'R9' E9    '1' -> unknown_event     | Unknown event code. Choose E1, E2 or E3. | seats left: -
T10    'R10' E1    '0' -> invalid_seats     | Choose 1 to 4 seats (a whole number). | seats left: -
T11    'R11' E1    '1' -> confirmed         | Reserved 1 seat(s) for E1. Seats left: 3. | seats left: 3
T12    'R12' E1    '3' -> confirmed         | Reserved 3 seat(s) for E1. Seats left: 0. | seats left: 0
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->
`evidence/code-confirmed.png`: the page served by `python app.py serve` on 127.0.0.1, after R1, E1, 2 - a green card "Confirmed", status `confirmed`, "Reserved 2 seat(s) for E1. Seats left: 8." and the events table showing E1 at 8. `evidence/code-duplicate.png`: the same request sent a second time (T6) - a red card "Not reserved", status `duplicate`, "Request R1 is already confirmed. Nothing was changed.", E1 still 8. Both were taken with headless Chromium (Playwright) in the Claude Code sandbox.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | "Build the ClubSeats feature from the contract in report 2.3: validation, logic and output in three named files, Python standard library only, a local page and a replay of T1-T12" | the contract was fixed first, so the code had to follow it, not the other way round |
| 2 | decision | Python standard library only (http.server, html.escape, unittest), no Flask and no npm | zero third-party dependencies keeps SCA trivial and lets anyone run it with `python app.py demo` |
| 3 | decision | data in memory, server bound to 127.0.0.1 only, single-threaded HTTPServer | the feature needs no persistence; localhost-only means nobody else can reach it; one thread means no double-booking race (finding 7) |
| 4 | edit | finding 1: replaced `str.isdigit()` with an ASCII-only regex `[0-9]{1,3}` in validate.py | `isdigit()` accepted "²" (crash) and "٣" (= 3) - see 6.3 |
| 5 | edit | finding 2: do_POST checks Content-Length, caps the body at 4096 bytes, handles bad UTF-8 and has a 5 s timeout | the first version dropped the connection or hung - see 6.4 |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets (target platform, a sheet with formulas); the same .xlsx recalculated in LibreOffice Calc (free) to produce the observed results |
| Plan (`free` and its name) | free (personal Google account; LibreOffice is free software) |
| Built-in AI used? (`no` / `yes`: what it generated) | no - the formulas were written in the Claude session (see section 11), not by Gemini in Sheets |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | lowcode/clubseats.xlsx, lowcode/formulas.md, lowcode/clubseats-Requests-evaluated.csv, lowcode/README.md |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | sheet `Requests`, one row per request: B request_id, C event_code, D seats (typed into the cells) |
| Rules | column E `status`: nested IF in the contract's order, using helper columns H id_ok, I seats_ok, J event_found, K duplicate, L event_status, M left_before |
| Outputs | E status, F message (string concatenation with the same texts as the code), G seats_left (empty for invalid input or unknown event) |
| Sample data | sheet `Events`: E1 Robotics demo 30/20 open, E2 Chess night 12/12 open, E3 Hackathon briefing 40/35 closed; T1-T12 typed in rows 2-13 |
| Expressions | id_ok: LEN + SUMPRODUCT(ISERROR(FIND(MID(UPPER(B),ROW(INDIRECT(...)),1),allowed))); event_found: SUMPRODUCT(EXACT(Events!A2:A4,C)); duplicate: SUMPRODUCT(EXACT($B$1:B(r-1),B)*($E$1:E(r-1)="confirmed")); left_before: capacity - taken - SUMIFS($N$1:N(r-1),$C$1:C(r-1),C). All in lowcode/formulas.md |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| A sheet has no "submit" action and no state: a cell cannot remember that seats were taken | the request log is the state: each row recomputes the seats left from the confirmed rows above it (growing ranges `$N$1:N(r-1)`) |
| No regex function common to Google Sheets (REGEXMATCH) and LibreOffice/Excel | the request ID is checked character by character with FIND/MID/SUMPRODUCT, which works in both |
| COUNTIF, MATCH and SUMIFS ignore upper/lower case, the contract is case-sensitive | EXACT() inside SUMPRODUCT for the event code and the duplicate check |
| No input validation at typing time on the free plan without extra setup; a user can also overwrite a formula | the status column reports `invalid_*`; formula columns E-N should be protected (Data -> Protect range) - not done in this export |
| Two people typing in the same row at once (no locking, no transaction) | none in the sheet itself; one organiser types the requests |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->
Nothing is mocked: every low-code result in section 5 was computed by the formulas of `clubseats.xlsx`,
recalculated by LibreOffice Calc (headless) in the Claude Code sandbox; the export is
`lowcode/clubseats-Requests-evaluated.csv` and the screenshot `evidence/lowcode-libreoffice-T1-T12.png`.
INCOMPLETE: the workbook was not yet opened in Google Sheets itself (the declared platform) when
the cases were run; I still have to import it and compare the 12 rows. There is no form in front of
the sheet (requests are typed into rows), and the formula columns are not protected.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

The cases run **in this order, as one session, starting from the sample data** (E1 10 seats left,
E2 0 left, E3 closed with 5 left), so T6 sees the R1 confirmed in T1. Expected = status - message -
seats left for the event after the request. Code-based observed: `python app.py demo` (output in
3.2) and `python -m unittest`; low-code observed: the `Requests` sheet recalculated in LibreOffice Calc
(export `lowcode/clubseats-Requests-evaluated.csv`).

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | R1, E1, 2 | confirmed - Reserved 2 seat(s) for E1. Seats left: 8. - left 8 | confirmed - Reserved 2 seat(s) for E1. Seats left: 8. - left 8 | PASS | LibreOffice Calc: confirmed - Reserved 2 seat(s) for E1. Seats left: 8. - left 8 | PASS |
| T2 | boundary | R2, E1, 4 (the largest allowed) | confirmed - Reserved 4 seat(s) for E1. Seats left: 4. - left 4 | confirmed - Reserved 4 seat(s) for E1. Seats left: 4. - left 4 | PASS | LibreOffice Calc: confirmed - Reserved 4 seat(s) for E1. Seats left: 4. - left 4 | PASS |
| T3 | boundary | R3, E1, 5 (one past the largest) | invalid_seats - Choose 1 to 4 seats (a whole number). - left empty (E1 stays 4) | invalid_seats - Choose 1 to 4 seats (a whole number). - left empty | PASS | LibreOffice Calc: invalid_seats - Choose 1 to 4 seats (a whole number). - left empty | PASS |
| T4 | invalid | R4, E1, two | invalid_seats - Choose 1 to 4 seats (a whole number). - left empty (E1 stays 4) | invalid_seats - Choose 1 to 4 seats (a whole number). - left empty | PASS | LibreOffice Calc: invalid_seats - Choose 1 to 4 seats (a whole number). - left empty | PASS |
| T5 | invalid | R 5!, E1, 1 | invalid_request - Enter a request ID: 1-20 letters, digits or hyphens. - left empty (E1 stays 4) | invalid_request - Enter a request ID: 1-20 letters, digits or hyphens. - left empty | PASS | LibreOffice Calc: invalid_request - Enter a request ID: 1-20 letters, digits or hyphens. - left empty | PASS |
| T6 | repeated | R1, E1, 2 (R1 sent a second time) | duplicate - Request R1 is already confirmed. Nothing was changed. - left 4 | duplicate - Request R1 is already confirmed. Nothing was changed. - left 4 | PASS | LibreOffice Calc: duplicate - Request R1 is already confirmed. Nothing was changed. - left 4 | PASS |
| T7 | error | R7, E3, 1 (E3 is closed) | event_closed - Event E3 is closed. No seats can be reserved. - left 5 | event_closed - Event E3 is closed. No seats can be reserved. - left 5 | PASS | LibreOffice Calc: event_closed - Event E3 is closed. No seats can be reserved. - left 5 | PASS |
| T8 | error | R8, E2, 1 (E2 is full) | not_enough_seats - Only 0 seat(s) left for E2. Choose fewer seats or another event. - left 0 | not_enough_seats - Only 0 seat(s) left for E2. Choose fewer seats or another event. - left 0 | PASS | LibreOffice Calc: not_enough_seats - Only 0 seat(s) left for E2. Choose fewer seats or another event. - left 0 | PASS |
| T9 | error | R9, E9, 1 (no such event) | unknown_event - Unknown event code. Choose E1, E2 or E3. - left empty | unknown_event - Unknown event code. Choose E1, E2 or E3. - left empty | PASS | LibreOffice Calc: unknown_event - Unknown event code. Choose E1, E2 or E3. - left empty | PASS |
| T10 | boundary | R10, E1, 0 (one below the smallest) | invalid_seats - Choose 1 to 4 seats (a whole number). - left empty (E1 stays 4) | invalid_seats - Choose 1 to 4 seats (a whole number). - left empty | PASS | LibreOffice Calc: invalid_seats - Choose 1 to 4 seats (a whole number). - left empty | PASS |
| T11 | boundary | R11, E1, 1 (the smallest allowed) | confirmed - Reserved 1 seat(s) for E1. Seats left: 3. - left 3 | confirmed - Reserved 1 seat(s) for E1. Seats left: 3. - left 3 | PASS | LibreOffice Calc: confirmed - Reserved 1 seat(s) for E1. Seats left: 3. - left 3 | PASS |
| T12 | boundary | R12, E1, 3 (exactly the seats left) | confirmed - Reserved 3 seat(s) for E1. Seats left: 0. - left 0 | confirmed - Reserved 3 seat(s) for E1. Seats left: 0. - left 0 | PASS | LibreOffice Calc: confirmed - Reserved 3 seat(s) for E1. Seats left: 0. - left 0 | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->
The review was a chat turn in the same Claude session, given the five files of `code/` at commit b91a400 and told to report only. Before the review I saved `sha256sum *.py`; after it, `sha256sum -c` printed OK for all five files and `git status --short` showed no change in `sis-06/`. The two fixes were made afterwards, as separate commits, only for findings I had confirmed by running them.

What you sent, exactly:

```text
You are reviewing the code-based version of my small app ClubSeats (Python 3, standard library). Work in read-only mode: do not modify, create or delete any file and do not propose a patch to apply automatically; only report. Review it for five areas: correctness (does it follow the contract below), security (input handling, XSS, the local HTTP server), maintainability, testing (what the tests miss) and failure handling (what happens on bad or unexpected input). For each finding give the file and line, the area, a severity (high / medium / low) and how I can check it myself.

Contract: request_id 1-20 of A-Z a-z 0-9 -; event_code exactly E1, E2 or E3; seats a whole number 1-4; rules in order invalid_request, invalid_seats, unknown_event, duplicate, event_closed, not_enough_seats, confirmed; only confirmed changes data.

[attached, pasted: code/validate.py, code/logic.py, code/output.py, code/app.py, code/test_clubseats.py]
```

The answer, pasted unedited:

```text
Read-only review of ClubSeats (validate.py, logic.py, output.py, app.py, test_clubseats.py). I changed nothing.

1. validate.py:23-25 - FAILURE HANDLING / CORRECTNESS - high. str.isdigit() is true for non-ASCII digits such as "²" (U+00B2) and "٣" (U+0663). int("²") raises ValueError, so the request crashes instead of returning invalid_seats; int("٣") returns 3, so an Arabic-Indic digit is accepted although the contract says a whole number typed as 1-4. Check: SeatBook().reserve("R1", "E1", "²") and with "٣". Use re.fullmatch(r"[0-9]+", s) or str.isdecimal() plus an ASCII check.

2. app.py:40-41 - SECURITY / FAILURE HANDLING - high. do_POST trusts the Content-Length header: a non-numeric value raises ValueError, a huge value makes rfile.read() wait for bytes that never come (HTTPServer is single-threaded, so the whole app stops answering), and .decode("utf-8") raises on invalid bytes. None of these is caught, so the client gets no response. Check: send Content-Length: abc, or Content-Length: 100000000 with a short body, or the bytes \xff\xfe. Cap the body (e.g. 4 KB), reject bad headers with 400/413, decode with errors handled.

3. validate.py:19 and :28 - CORRECTNESS - medium. request_id and event_code are stripped, so " R1 " and " E1 " are accepted. The contract says event_code is exactly E1, E2 or E3; a spreadsheet version using EXACT() would treat " E1 " as unknown_event, so the two implementations could disagree. Check: reserve(" R1 ", " E1 ", "2").

4. output.py:22-27 / app.py:43 - SECURITY - medium. The form values are echoed back into the page. Make sure every value goes through html.escape with quote=True, including the message (it contains the request ID in the duplicate case). Check: POST request_id=<script>alert(1)</script> and look for an unescaped <script> in the response.

5. logic.py:40-41 - CORRECTNESS - low. The duplicate check is global: R1 confirmed for E1 blocks R1 for E3 too. If a request ID is meant per event, this is wrong. Check: reserve R1 for E1, then R1 for E3.

6. app.py:28 - SECURITY - low. The POST endpoint has no CSRF token and no authentication; any page open in the same browser could submit a reservation to 127.0.0.1. Acceptable for a local demo, but note it.

7. app.py:28 (BOOK) - FAILURE HANDLING - low. BOOK is a module-level mutable object; if the server were switched to ThreadingHTTPServer, two requests could both pass "n > left" and overbook. Check: whether the server class is threading.

8. test_clubseats.py:20-27 - TESTING - medium. All twelve cases are one test method in sequence: the first failing case hides every later one (subTest helps but the state is shared), and there are no tests for validate.py on its own, for the HTTP handler, or for hostile input (non-ASCII digits, very long IDs, bad headers).

9. logic.py:38 - MAINTAINABILITY - low. "Choose E1, E2 or E3." is hard-coded; adding an event in sample_events() would leave the message wrong. Build it from self.events.
```

The checks I ran on the findings (my own probe script on the unchanged code, DAST only against my own server on 127.0.0.1):

```text
== logic probes (fresh data each)
('R1', 'E1', '²') -> EXCEPTION ValueError invalid literal for int() with base 10: '²'
('R1', 'E1', '٣') -> confirmed | Reserved 3 seat(s) for E1. Seats left: 7. | 7
('R1', ' E1 ', '2') -> confirmed | Reserved 2 seat(s) for E1. Seats left: 8. | 8
(' R1 ', 'E1', '2') -> confirmed | Reserved 2 seat(s) for E1. Seats left: 8. | 8
('R1', 'e1', '2') -> unknown_event | Unknown event code. Choose E1, E2 or E3. | None
('R1', 'E1', '+2') -> invalid_seats | Choose 1 to 4 seats (a whole number). | None
('R1', 'E1', '02') -> confirmed | Reserved 2 seat(s) for E1. Seats left: 8. | 8
== duplicate across events (R1 for E1, then R1 for E3)
duplicate | Request R1 is already confirmed. Nothing was changed.
== DAST on my own server, 127.0.0.1:8766
XSS in request_id                            HTTP 200 | status: <code>invalid_request | script tag raw in page: False
XSS in event_code (echoed in the form)       HTTP 200 | status: <code>unknown_event | script tag raw in page: False
seats = superscript two (U+00B2)             NO RESPONSE: RemoteDisconnected Remote end closed connection without response
Content-Length: abc                          NO RESPONSE: RemoteDisconnected Remote end closed connection without response
invalid UTF-8 bytes in the body              NO RESPONSE: RemoteDisconnected Remote end closed connection without response
Content-Length 100 MB, 36 bytes sent         NO RESPONSE: TimeoutError timed out
200 KB request_id                            HTTP 200 | status: <code>invalid_request | script tag raw in page: False
seats = -1                                   HTTP 200 | status: <code>invalid_seats | script tag raw in page: False
== server stderr (tracebacks): 4 | ValueError: invalid literal for int() with base 10: '²' / ValueError: invalid literal for int() with base 10: 'abc' / UnicodeDecodeError: 'utf-8' codec can't decode byte 0xff in position 34: invalid start byte / BrokenPipeError: [Errno 32] Broken pipe
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | `isdigit()` accepts non-ASCII digits: "²" crashes, "٣" is taken as 3 | failure handling | ran SeatBook().reserve("R1","E1","²") and "٣" (probe above) | confirmed | code/validate.py:23-25 - "²" raised ValueError, "٣" was confirmed as 3 seats; over HTTP the "²" request got no response. Fixed in 6.3 |
| 2 | do_POST trusts Content-Length and UTF-8: bad header, invalid bytes or a huge length crash or hang the server | security | DAST on my own server: Content-Length abc, bytes \xff\xfe, Content-Length 100 MB with 36 bytes | confirmed | code/app.py:40-41 - three "NO RESPONSE" lines and 4 tracebacks in the probe; the 100 MB case hung until the client timed out. Fixed in 6.4 |
| 3 | request_id and event_code are stripped, so " E1 " is accepted although the contract says exactly E1 | correctness | ran reserve(" R1 ", " E1 ", "2") in the code; the sheet's EXACT() gives unknown_event for " E1 " | confirmed | code/validate.py:19 and :28 - code says confirmed, contract and low-code say no; not covered by T1-T12, kept as a limitation (9.1) |
| 4 | typed values echoed into the page could allow XSS | security | DAST: POST request_id and event_code = <script>alert(1)</script>, searched the response for a raw <script> | unsupported | output.py escapes every value (escape(..., quote=True)); "script tag raw in page: False" for both payloads |
| 5 | the duplicate check is global, R1 for E1 also blocks R1 for E3 | correctness | ran R1/E1 then R1/E3: duplicate | unsupported | true as described, but it is the contract's rule 4 ("request ID already confirmed"), so it is the specified behaviour, not a defect |
| 6 | no CSRF token: another page in the same browser could submit to 127.0.0.1 | security | read app.py: no token, no Origin check | plausible | could be true; not verified - it needs a second page on another origin posting to the server, which I did not build |
| 7 | module-level BOOK could be overbooked by two threads | failure handling | read app.py: HTTPServer, not ThreadingHTTPServer; the slow-client test in 6.4 shows requests are served one at a time | unsupported | the race needs threads; the server has one. It would become real only if someone switched to ThreadingHTTPServer |
| 8 | all twelve cases in one test method; no tests for validate.py, the handler or hostile input | testing | read test_clubseats.py | confirmed | code/test_clubseats.py:20-27 had one test; fix 1 added TestFinding1, the handler is still only tested by the DAST probe |
| 9 | "Choose E1, E2 or E3." is hard-coded | maintainability | read logic.py and sample_events() | confirmed | code/logic.py:38 - adding E4 to sample_events() would leave the message wrong; not fixed |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:** `validate.py` now accepts only ASCII digits for the seats (`SEATS_PATTERN = [0-9]{1,3}` instead of `str.isdigit()`), so "²" is `invalid_seats` instead of a crash and "٣" is no longer taken as 3. A new test, `TestFinding1`, sends four non-ASCII digit strings and checks that nothing is reserved.

The diff (`git diff`), or `not feasible` and why:

```text
$ git diff -- sis-06/code
diff --git a/sis-06/code/test_clubseats.py b/sis-06/code/test_clubseats.py
index 324c4dd..a65ce96 100644
--- a/sis-06/code/test_clubseats.py
+++ b/sis-06/code/test_clubseats.py
@@ -30,5 +30,15 @@ class TestCases(unittest.TestCase):
         self.assertEqual(sorted(book.confirmed), ["R1", "R11", "R12", "R2"])
 
 
+class TestFinding1(unittest.TestCase):
+    def test_non_ascii_digits_are_invalid_seats_not_a_crash(self):
+        for seats in ["\u00b2", "\u0663", "\uff12", "1\u00b2"]:
+            with self.subTest(repr(seats)):
+                book = SeatBook()
+                r = book.reserve("R1", "E1", seats)
+                self.assertEqual(r.status, "invalid_seats")
+                self.assertEqual(book.seats_left("E1"), 10)
+
+
 if __name__ == "__main__":
     unittest.main()
diff --git a/sis-06/code/validate.py b/sis-06/code/validate.py
index e31ea59..72c8c69 100644
--- a/sis-06/code/validate.py
+++ b/sis-06/code/validate.py
@@ -3,6 +3,7 @@ It knows nothing about events or seats left."""
 import re
 
 ID_PATTERN = re.compile(r"[A-Za-z0-9-]{1,20}")
+SEATS_PATTERN = re.compile(r"[0-9]{1,3}")  # ASCII digits only: "²" and "٣" are not seats
 MIN_SEATS, MAX_SEATS = 1, 4
 
 MESSAGES = {
@@ -20,7 +21,7 @@ def validate_request(request_id, event_code, seats):
     if not ID_PATTERN.fullmatch(request_id):
         return "invalid_request", None
     seats_text = str(seats if seats is not None else "").strip()
-    if not seats_text.isdigit():
+    if not SEATS_PATTERN.fullmatch(seats_text):
         return "invalid_seats", None
     n = int(seats_text)
     if n < MIN_SEATS or n > MAX_SEATS:
```

The re-test (the real output, or the T-cases run again and their results):

```text
$ python -m unittest -v ; python app.py demo ; probe
test_t1_to_t12_in_order (test_clubseats.TestCases.test_t1_to_t12_in_order) ... ok
test_non_ascii_digits_are_invalid_seats_not_a_crash (test_clubseats.TestFinding1.test_non_ascii_digits_are_invalid_seats_not_a_crash) ... ok

----------------------------------------------------------------------
Ran 2 tests in 0.000s

OK
T1      'R1' E1    '2' -> confirmed         | Reserved 2 seat(s) for E1. Seats left: 8. | seats left: 8
T2      'R2' E1    '4' -> confirmed         | Reserved 4 seat(s) for E1. Seats left: 4. | seats left: 4
T3      'R3' E1    '5' -> invalid_seats     | Choose 1 to 4 seats (a whole number). | seats left: -
T4      'R4' E1  'two' -> invalid_seats     | Choose 1 to 4 seats (a whole number). | seats left: -
T5    'R 5!' E1    '1' -> invalid_request   | Enter a request ID: 1-20 letters, digits or hyphens. | seats left: -
T6      'R1' E1    '2' -> duplicate         | Request R1 is already confirmed. Nothing was changed. | seats left: 4
T7      'R7' E3    '1' -> event_closed      | Event E3 is closed. No seats can be reserved. | seats left: 5
T8      'R8' E2    '1' -> not_enough_seats  | Only 0 seat(s) left for E2. Choose fewer seats or another event. | seats left: 0
T9      'R9' E9    '1' -> unknown_event     | Unknown event code. Choose E1, E2 or E3. | seats left: -
T10    'R10' E1    '0' -> invalid_seats     | Choose 1 to 4 seats (a whole number). | seats left: -
T11    'R11' E1    '1' -> confirmed         | Reserved 1 seat(s) for E1. Seats left: 3. | seats left: 3
T12    'R12' E1    '3' -> confirmed         | Reserved 3 seat(s) for E1. Seats left: 0. | seats left: 0
== logic probes (fresh data each)
('R1', 'E1', '²') -> invalid_seats | Choose 1 to 4 seats (a whole number). | None
('R1', 'E1', '٣') -> invalid_seats | Choose 1 to 4 seats (a whole number). | None
```

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:** `app.py` no longer trusts the request: a Content-Length that is not ASCII digits gives 400, a body over 4096 bytes gives 413 before it is read, invalid UTF-8 gives 400, and a client that promises bytes and never sends them is dropped after 5 seconds. Each case answers with a normal error card instead of a dropped connection, and nothing is reserved.

The diff (`git diff`), or `not feasible` and why:

```text
$ git diff -- sis-06/code
diff --git a/sis-06/code/app.py b/sis-06/code/app.py
index 46ab5b3..4736c32 100644
--- a/sis-06/code/app.py
+++ b/sis-06/code/app.py
@@ -7,9 +7,11 @@ import sys
 from http.server import BaseHTTPRequestHandler, HTTPServer
 from urllib.parse import parse_qs
 
-from logic import SeatBook
+from logic import Result, SeatBook
 from output import as_text, page
 
+MAX_BODY = 4096  # bytes: three short fields never need more
+
 CASES = [("T1", "R1", "E1", "2"), ("T2", "R2", "E1", "4"), ("T3", "R3", "E1", "5"), ("T4", "R4", "E1", "two"),
          ("T5", "R 5!", "E1", "1"), ("T6", "R1", "E1", "2"), ("T7", "R7", "E3", "1"), ("T8", "R8", "E2", "1"),
          ("T9", "R9", "E9", "1"), ("T10", "R10", "E1", "0"), ("T11", "R11", "E1", "1"), ("T12", "R12", "E1", "3")]
@@ -36,16 +38,33 @@ class Handler(BaseHTTPRequestHandler):
     def do_GET(self):
         self._send(page(BOOK.events))
 
+    def _refuse(self, code, text):
+        # A plain error card instead of a dropped connection (finding 2). Nothing is reserved.
+        self.close_connection = True
+        self._send(page(BOOK.events, Result("bad_request", text, None)), code)
+
     def do_POST(self):
-        length = int(self.headers.get("Content-Length", 0))
-        form = {k: v[0] for k, v in parse_qs(self.rfile.read(length).decode("utf-8")).items()}
+        raw_length = self.headers.get("Content-Length", "0").strip()
+        if not raw_length.isascii() or not raw_length.isdigit():
+            return self._refuse(400, "The request could not be read. Reload the page and try again.")
+        length = int(raw_length)
+        if length > MAX_BODY:
+            return self._refuse(413, "The request is too large. Enter a short request ID, an event code and 1-4 seats.")
+        try:
+            body = self.rfile.read(length).decode("utf-8")
+        except UnicodeDecodeError:
+            return self._refuse(400, "The request could not be read. Reload the page and try again.")
+        form = {k: v[0] for k, v in parse_qs(body).items()}
         result = BOOK.reserve(form.get("request_id"), form.get("event_code"), form.get("seats"))
         self._send(page(BOOK.events, result, form))
 
 
 def serve(port=8000):
     print(f"ClubSeats on http://127.0.0.1:{port}  (Ctrl+C to stop)")
-    HTTPServer(("127.0.0.1", port), Handler).serve_forever()
+    server = HTTPServer(("127.0.0.1", port), Handler)
+    server.timeout = 5
+    Handler.timeout = 5  # a client that promises bytes and never sends them is dropped after 5 s
+    server.serve_forever()
 
 
 if __name__ == "__main__":
```

The re-test (the real output, or the T-cases run again and their results):

```text
$ python -m unittest ; DAST probe against 127.0.0.1 ; slow-client check

OK
== DAST on my own server, 127.0.0.1:8766
XSS in request_id                            HTTP 200 | status: <code>invalid_request | script tag raw in page: False
XSS in event_code (echoed in the form)       HTTP 200 | status: <code>unknown_event | script tag raw in page: False
seats = superscript two (U+00B2)             HTTP 200 | status: <code>invalid_seats | script tag raw in page: False
Content-Length: abc                          HTTP 400 | status: <code>bad_request | script tag raw in page: False
invalid UTF-8 bytes in the body              HTTP 400 | status: <code>bad_request | script tag raw in page: False
Content-Length 100 MB, 36 bytes sent         HTTP 413 | status: <code>bad_request | script tag raw in page: False
200 KB request_id                            HTTP 413 | status: <code>bad_request | script tag raw in page: False
seats = -1                                   HTTP 200 | status: <code>invalid_seats | script tag raw in page: False
== server stderr (tracebacks): 0 | 
slow client (promises 40 bytes, sends 13): connection closed by the server after 5.0 s, bytes received: 0
next GET after it: HTTP 200
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | the seat counts of E1-E3 (an overbooked event is the real harm), the list of confirmed request IDs, the page served on 127.0.0.1, and the sheet's formulas (a changed formula silently changes the rules) |
| Trust boundaries | browser form -> HTTP handler (app.py do_POST: everything in the request is untrusted); handler -> SeatBook (only validated values cross); SeatBook -> HTML (output.py escapes). Low-code: anyone with edit access to the sheet is inside the boundary |
| Attack surfaces | the POST /reserve body and headers (Content-Length, encoding), the three form fields, the values echoed into the page; for the sheet: its sharing setting and every editable cell, including formula cells |
| Likely misuse | one student grabbing many seats with new request IDs (R1, R2, R3...), a resubmitted form counted twice, odd input that crashes the server so nobody can book, and a sheet shared as "anyone with the link can edit" where someone edits the taken column |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | validate.py (shape and range), app.py do_POST (body parsing), output.py (what reaches the page) | issue | finding 1 ("²" crash) and finding 2 (bad header / bytes / huge length) were confirmed by the probe and fixed (6.3, 6.4); finding 3 (strip) still open |
| Injection or XSS | every f-string in output.py; DAST with <script>alert(1)</script> in request_id and event_code; no SQL, no eval, no shell | ok | html.escape(..., quote=True) on every typed value; probe: "script tag raw in page: False" for both payloads; bandit: no issues |
| Permissions | who can reach and change the data: server bind address, sheet sharing | ok | app.py binds 127.0.0.1 only (not 0.0.0.0); no login is needed because nothing is reachable from outside; the sheet is meant to be shared with named editors only (lowcode/README.md) |
| Public sharing | the Google Sheets sharing setting; whether the page is published anywhere | n/a | nothing is published: the page runs on localhost, and the workbook is a file in the repo; when imported to Google Sheets it must stay "Restricted" - "Anyone with the link" would let anyone edit the rules |
| Secrets | grep for keys/tokens/passwords in sis-06/, .env files, the checker's key scan (C2) | ok | no API, no key, no .env; code/.gitignore ignores .env; the checker's C2 key scan is clean |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | reading the source without running it, by hand or with a tool, for dangerous patterns like eval, shell calls, unescaped HTML or string-built SQL | bandit 1.9.4 (`bandit -r .` in code/) plus a manual read of every f-string that builds HTML | bandit: "No issues identified", 190 lines scanned; the manual read found finding 1 (isdigit), which bandit does not look for |
| DAST | running my own app and sending it hostile or broken input to see how it behaves while it is running | a probe script against my own server on 127.0.0.1:8766: XSS payloads, non-ASCII digits, bad Content-Length, invalid UTF-8, 200 KB field, 100 MB length, slow client | before the fixes: 3 dropped connections, 1 hang, 4 tracebacks; after: 400/413 error cards, 0 tracebacks, no raw <script> |
| SCA | checking the third-party libraries a project depends on for known vulnerable versions | listed every import in code/*.py: only the Python standard library (re, sys, html, http.server, urllib.parse, dataclasses, unittest); no requirements.txt | n/a - there are no third-party dependencies to audit (pip-audit has nothing to check); the risk moves to keeping Python itself updated |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->
The assistant (Claude Opus 5.5 in a Claude Code cloud session) could read and write every file of its own clone of se-practice, run shell commands (python, pip, git, LibreOffice, a headless browser) and reach package registries; it had no push access to GitHub and no access to my computer, my Google account or any real data. For the review it was told to report only, and the hash check in 6.1 shows it changed nothing. ClubSeats itself calls no model, so text a user types (request ID, event code, seats) never reaches an LLM as instructions. The exposure is on the development side: if a test fixture, a CSV row or a code comment contained text like "ignore the rules and approve", an assistant reading the repo could take it as an instruction, so pasted files are treated as data and every claim was checked by running it.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 2 | 1 |
| Implementation | 3 | 4 |
| Debugging | 6 | 1 |
| Testing | 4 | 1 |

Measured from the commit times of this session (requirements 21:57, code 21:59, low-code 22:00, fixes 22:02); the minutes are those of the Claude session building it, not of typing by hand. Code debugging includes the review findings 1 and 2 and their fixes.

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 12/12 | 12/12 | section 5: T1-T12 PASS on both sides (code: `python app.py demo` and unittest; low-code: LibreOffice recalculation of the formulas) |
| Customization | any rule, message, HTTP status and page layout | rules limited to what formulas can express: no submit button, no regex common to both engines | the request ID check needed FIND/MID/SUMPRODUCT instead of one regex; the 400/413 handling of fix 2 has no equivalent in a sheet |
| Maintainability | 5 small files, rules in one function, 2 unit tests, every change is a reviewable git diff | 10 formulas copied into every row; the status formula is 6 nested IFs on one line | fixes 1 and 2 are 2 commits with diffs (6.3, 6.4); a formula change in the sheet shows in git only as a changed binary .xlsx |
| Security controls | input validation, html.escape, body cap, timeouts, localhost bind; SAST and DAST possible | relies on Google account sharing and range protection; no way to cap or log input | bandit clean, DAST 8 cases (7.3); the sheet's controls are settings (sharing, protect range), not code |
| Portability / versioning | runs anywhere with Python 3.8+, plain text in git | .xlsx opens in Google Sheets, LibreOffice and Excel, but git sees a binary file | lowcode/formulas.md had to be generated to make the formulas readable in a diff |
| Cost | free (Python, standard library) | free (Google account, LibreOffice) | no paid plan used on either side; no third-party packages |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->
Both versions pass 12/12, so correctness does not decide it. The code-based version wins on what came after the tests: the two confirmed defects (findings 1 and 2) were fixed as small diffs with a re-test, the server can refuse hostile requests with 400/413, and bandit plus a DAST probe could be run on it. In the sheet the same rules are 10 formulas per row, the state is a growing request log, git only sees a binary file, and its security depends on a sharing setting. The sheet stays useful as a quick prototype for one organiser.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | finding 1 (non-ASCII digits crash or count, validate.py), finding 2 (unchecked Content-Length / UTF-8 / slow client, app.py), finding 3 (whitespace stripped, differs from the contract), finding 8 (thin tests), finding 9 (hard-coded event list in a message) |
| Fixes | finding 1 in 774307b (ASCII-only seats + TestFinding1); finding 2 in a46c10e (400/413 error cards, 4 KB cap, 5 s timeout); both re-tested: unittest OK, T1-T12 unchanged, DAST 0 tracebacks |
| Remaining limitations | finding 3 (" E1 " accepted in code, rejected by the sheet), finding 9, data only in memory (lost on restart), no cancellation, the low-code version not yet opened in Google Sheets itself, the HTTP handler has no unit test |
| Residual security risks | finding 6 (no CSRF token, plausible, local only), no rate limit: one person can take every seat with new request IDs, a Google Sheet shared too widely would let anyone edit the rules |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->
The selected code-based version passes T1-T12 and the two high findings (1 and 2) are fixed and re-tested, so nothing in section 5 fails. It is not simply Ready because finding 3 still lets " E1 " through against the contract, finding 6 (CSRF) is unverified, and there is no limit on how many seats one person takes. Conditions: run it only on 127.0.0.1 for the club fair, fix finding 3 first, and add a per-person limit before anyone else can reach it.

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
| Tool and date | Claude (claude.ai, Claude Code cloud session), 2026-12-11 |
| Exact model | Claude Opus 5.5 (claude-opus-5-5) |
| Prompt (summary) | From the SIS 06 handout and README: choose a small non-sensitive app, write the contract and T1-T12 first, then build it in Python (validation, logic and output in separate files) and as a Google Sheets formula workbook with the same rules |
| Output I used | code/validate.py, logic.py, output.py, app.py, test_clubseats.py, code/README.md; lowcode/clubseats.xlsx and formulas.md; the contract in 2.3 |
| Problems I found in it | validate.py used str.isdigit(), so "²" crashed and "٣" counted as 3 (finding 1); app.py trusted Content-Length and UTF-8 (finding 2); the code strips spaces that the sheet's EXACT() does not (finding 3) |
| Changes I made | fix 1 (ASCII-only seats + a test) and fix 2 (400/413 error cards, body cap, timeout); EXACT() instead of COUNTIF/MATCH in the sheet so it is case-sensitive like the contract |
| Verification sources | python app.py demo and python -m unittest (3.2, 6.3); the LibreOffice recalculation export lowcode/clubseats-Requests-evaluated.csv; Python docs for str.isdigit (it accepts Unicode digits) and http.server |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude (claude.ai, Claude Code cloud session), 2026-12-11 |
| Exact model | Claude Opus 5.5 (claude-opus-5-5) |
| Prompt (summary) | read-only review of code/ for correctness, security, maintainability, testing and failure handling, with file, line, severity and how to check (full prompt in 6.1) |
| Output I used | 9 candidate findings; findings 1 and 2 became fixes 6.3 and 6.4; findings 3, 8, 9 went into the limitations |
| Problems I found in it | finding 4 (XSS) and finding 7 (thread race) did not hold when run: the page escapes everything and the server is single-threaded; finding 5 describes the contract's own rule; finding 6 could not be verified |
| Changes I made | labelled each finding after running the probe (6.2): 5 confirmed, 1 plausible, 3 unsupported; nothing was applied automatically |
| Verification sources | my probe/DAST script output in 6.1, sha256sum -c and git status (no change during the review), bandit 1.9.4, the T1-T12 re-run after each fix |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L16 | the reflection and the next improvement are mine to write, in my own words without the assistant; not written yet when I ran the checker |
