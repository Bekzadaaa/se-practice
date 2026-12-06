# lowcode/ - the low-code build

Builder: **Google Sheets, free plan** (a sheet with formulas). `smart-campus-checker.xlsx` is the sheet: import it with
File > Import > Upload > "Replace spreadsheet" (or open it in Drive). `formulas.md` has every formula, as pasted in
lab-report.md section 5.2. There is no builder export on the free plan beyond this file, so the file is the export.

**What was and was not run.** The sheet was generated as an .xlsx file by the assistant (Claude Code) and its formulas were
evaluated with LibreOffice Calc 24.2 in headless mode, for T1-T8 and the hostile inputs (`evidence/lowcode-libreoffice-T1.png`
and `-T2.png` are LibreOffice renderings, not Google Sheets screenshots). It has **not yet been imported into or run in
Google Sheets**: the student still has to do that, re-run T1-T8 there, and take a `lowcode-sheets-*.png` screenshot.
The two engines could differ on a formula, so the verdicts of the low-code side in lab-report.md stay `NOT RUN` until then.
