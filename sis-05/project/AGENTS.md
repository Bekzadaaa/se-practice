# AGENTS.md - Expense Tracker (CLI)

Instructions for coding agents working in this repository (`sis-05/project/`).

## Purpose

A small command-line tool for a group of friends: record who paid for what, show totals per
category, and split a bill equally. Money correctness matters more than features.

## Architecture

- `tracker.py` - pure logic: `make_expense`, `total`, `split_equally`, `category_label`,
  `service_fee`, `totals_by_category`. No printing, no file access.
- `storage.py` - `load` / `save` of the JSON data file (`expenses.json`, or `EXPENSES_FILE`).
- `cli.py` - argparse interface (`add`, `list`, `total`, `split`); the only place that prints.
- `tests/test_tracker.py` - unit tests (standard-library `unittest`).

## Setup

Python 3 only (developed and tested with Python 3.12; other versions are untested). There are no
third-party dependencies and nothing to install.
Work from the `sis-05/project/` folder.

## Safe commands

These exist and are safe to run:

- Test: `python -m unittest discover -s tests -t .`
- Build check (byte-compile everything): `python -m compileall -q .`
- Run: `python cli.py list` (also `add`, `total`, `split`; see README.md)

No linter, formatter or CI is configured. Do not invent or install one; propose it instead.
Always set `EXPENSES_FILE=/tmp/test-expenses.json` when trying the CLI, so the real data file
is not touched.

## Coding conventions

- Standard library only; Python 3 (tested on 3.12).
- Keep `tracker.py` free of input/output; printing belongs to `cli.py`.
- Money is rounded to cents; never compare money amounts with `==` on raw floats.
- Raise `ValueError` for invalid input; the CLI turns it into a readable message.
- Small, focused diffs. One behaviour change per commit, with a test.

## Test expectations

Before any change is called done, `python -m unittest discover -s tests -t .` must pass with
no failures. A bug fix needs a regression test that fails before the fix. Do not delete or
weaken a test to make it pass. Report the exact command output; never write "tests pass"
without having run them.

## Forbidden actions

- Never commit secrets, credentials, tokens, API keys, passwords or a `.env` file.
- Never deploy or publish to production, and never create a release.
- Never run destructive commands: no `rm -rf`, no `git reset --hard`, no `git push --force`,
  no deleting data files, no dropping data.
- Never add, upgrade or remove dependencies or packages without human review and approval.
- A human must review and approve every change before it is merged; do not merge pull requests.
