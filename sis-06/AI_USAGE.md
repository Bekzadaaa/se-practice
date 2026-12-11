# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai, Claude Code cloud session) | Claude Opus 5.5 (claude-opus-5-5) | code-based implementation (Task 2) | code/validate.py, logic.py, output.py, app.py, test_clubseats.py, README.md, .gitignore |
| Claude (claude.ai, Claude Code cloud session) | Claude Opus 5.5 (claude-opus-5-5) | read-only code review (Task 5) | none — "do not modify files"; sha256sum -c and git status showed no change |
| Claude (claude.ai, Claude Code cloud session) | Claude Opus 5.5 (claude-opus-5-5) | the low-code workbook (formulas), the two fixes, the probe/DAST script, the screenshots, and the first draft of report.md sections 1–9 and 11 (contract, AC, verdicts, labels, threat model, selection, decision) | lowcode/*, evidence/*, report.md |

**The low-code platform's built-in AI:** not used

**The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards:** yes — a report-only chat turn; the file hashes were checked before and after (report 6.1)

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** <!-- yes / no: the probe was run in the Claude session; re-run `python app.py demo` and read 6.2 before answering -->

**The eight test cases in report.md §5 were written before I built either version:** yes — commit f7019cf ("test cases before implementation") comes before the code (b91a400) and the sheet (b3e14a4)

**No simulated or mocked result is counted as PASS:** yes — the low-code results were computed by the formulas in LibreOffice Calc, not typed in

**I tested only my own application, on my own machine or my own free account:** yes — every DAST request went to 127.0.0.1 in the sandbox

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** <!-- yes / no: they were drafted by Claude (row 3 above); answer after you have checked or rewritten them. The reflection (section 10) is yours to write. -->

**Every output in report.md was pasted from a real run, unedited:** yes — the runs were made in the Claude Code cloud sandbox (Linux, Python 3.12)

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes — fictional events and request IDs only

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. -->

Signed: Sultan Bekzada
Date: 2026-12-11
