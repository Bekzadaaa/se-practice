# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai chat with a code sandbox) | Claude Sonnet 5.5 | read-only risk review (Task 4) | none — "do not modify files" |
| Claude (claude.ai chat with a code sandbox) | Claude Sonnet 5.5 | wrote the whole project (it is not my own code), `project/AGENTS.md`, the pattern decision, both mitigations and their tests | everything under `project/` |
| Claude (claude.ai chat with a code sandbox) | Claude Sonnet 5.5 | ran every command and drafted every section of `report.md`, `AI_USAGE.md` and `submission.yml` | `report.md`, `AI_USAGE.md`, `submission.yml` |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes (a reading pass on a clean git worktree; `git status --short` was empty afterwards)

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes.


**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
The assistant did load it from a repository

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** no. They were drafted by the assistant. The reflection in report.md §10 is marked as a draft.

**Every output in report.md was pasted from a real run, unedited:** yes. Every output block was captured
from a real run in the assistant's sandbox and inserted by a script. Nothing was typed by hand into them.

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes

**Anything I accepted from the AI without fully understanding it:**
Nothing in `project/` is hard to follow, but I accepted all of it, including `tracker.py` (the cents arithmetic
in `split_equally`), `cli.py` (the error handling in the `add` command) and `tests/test_tracker.py`, from the
assistant as written. The review in report.md §5.1 was written by the same assistant that wrote the code, so it
is not an independent reviewer.

Signed: Sultan Bekzada 
Date: 2026-12-06
