# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (cloud session) | claude-sonnet-5-5 | the code-based build, with the deck's implementation prompt (Task 3); the contract and T1-T8 text; the tests; the screenshots; drafts of every section of lab-report.md except §10 | app/src/validation.ts, checker.ts, checker.test.ts, data/rooms.ts, App.tsx, components/AvailabilityForm.tsx, ResultPanel.tsx, index.css, evidence/, lab-report.md |
| Claude Code (cloud session), no builder AI | claude-sonnet-5-5 (Gemini in Sheets was NOT used) | the low-code build: it generated the .xlsx with openpyxl and evaluated it in LibreOffice Calc; nothing was built inside Google Sheets (Task 4) | lowcode/smart-campus-checker.xlsx, formulas.md, README.md, evidence/lowcode-libreoffice-* |
| Claude Code sub-agent (fresh, one file read, no other tool) | claude-sonnet-5-5 per the session log | the comparison, with the deck's comparison prompt (Part 8) | none — a chat |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** no, not yet
The decisions in §4.4 were made by the assistant while it built, and I have not yet read each file myself. I will, before I submit, and change this to yes only if I have.

**The contract and T1–T8's expected results were committed before either build:** yes
The commit "contract and test inputs before implementation" comes before the code build and the low-code build in `git log`.

**No booking rule was changed to make one build pass:** yes
`booking.ts` is unchanged since the baseline commit; only the bookings of room A-101 (data) were replaced by the contract's B1 and B2.

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes
The low-code side is `NOT RUN` in all eight rows: it was only pre-checked in LibreOffice Calc, not in Google Sheets.

**I tested only my own builds and my own account in §8:** yes

**I labelled every claim in §9.3 after checking it myself:** no, not yet
The checks and labels in §9.3 were done by the assistant with commands it ran, not by me. I will repeat them before I submit.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
Only Claude Code, claude-sonnet-5-5, the tool in the table: it drafted every section of lab-report.md except §10. The deck prompts in §4.3 and §9.2 were put in by the assistant, I did not type them myself. The implementation answer in §4.3 is its own description of the diff.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes, with one limit
The test run in §4.2 is real terminal output from a stand-in runner, not from Vitest (no network in the sandbox); the page and sheet runs are unedited. The real `npx vitest run` still has to replace it.

**Anything I accepted from the AI without fully understanding it:**
So far all of it: `checker.ts`, `validation.ts` (the regular expressions), the nested formulas in `lowcode/formulas.md` (the 21-parenthesis message formula) and the recommendation in §9.4, which the assistant wrote from the evidence. I have not yet read them against the checks in §4.4. §10 is mine to write.

Signed: (to be signed by Sultan Bekzada once the lines above are true)
Date:
