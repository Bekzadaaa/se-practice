# ClubSeats — code-based version (SIS 06)

Reserve 1 to 4 seats for a fictional student-club event. Python 3.8+ and the standard library only:
nothing to install.

| File | Part |
| --- | --- |
| `validate.py` | input validation (`validate_request`) |
| `logic.py` | core logic and sample data (`SeatBook.reserve`) |
| `output.py` | user-facing output: terminal text (`as_text`) and the HTML page (`page`) |
| `app.py` | entry point: the T1-T12 replay and the local web page |
| `test_clubseats.py` | T1-T12 as an automated test |

## Run

```text
cd sis-06/code
python app.py demo
python -m unittest -v
python app.py serve 8000
```

`demo` replays T1-T12 of report section 5 on fresh data. `serve` starts the page on
http://127.0.0.1:8000 (only on this machine); the data lives in memory and resets when it stops.
