# Expense Tracker (CLI)

A small command-line tool for a group of friends: record who paid for what, see totals,
and split a bill equally. Pure Python 3, standard library only.

## Run

```
python cli.py add alice 12.50 food --note "lunch"
python cli.py add bob 8 transport
python cli.py list
python cli.py total
python cli.py split 100.10 alice bob carol
```

Data is stored in `expenses.json` in the current folder (override with the `EXPENSES_FILE`
environment variable).

## Test

```
python -m unittest discover -s tests -t .
```

## Files

- `tracker.py` - expense logic (create, total, split, labels, fees)
- `storage.py` - load/save the JSON file
- `cli.py` - command-line interface
- `tests/test_tracker.py` - unit tests
