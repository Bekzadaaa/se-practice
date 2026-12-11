# ClubSeats — low-code version (Google Sheets, free)

Files:

- `clubseats.xlsx` — the workbook: sheet `Requests` (the app, T1-T12 already typed in) and `Events`
  (the sample data). Formulas only: no script, no add-on, no macro.
- `formulas.md` — every formula of the `Requests` sheet, column by column.
- `clubseats-Requests-evaluated.csv` — the `Requests` sheet as computed by LibreOffice Calc
  (headless) from those formulas: the low-code observed results of report section 5.

To run it in Google Sheets: sheets.new → File → Import → Upload `clubseats.xlsx` → Replace
spreadsheet. Type a new request in the next empty row (B request ID, C event code, D seats) and
copy the formulas of row 13 (E:N) down one row. Share it only with named people ("Restricted"),
never "Anyone with the link".
