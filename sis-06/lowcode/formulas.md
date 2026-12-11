# ClubSeats low-code version: the formulas

Platform: **Google Sheets** (free Google account). The same workbook `clubseats.xlsx` opens in Google Sheets
(File → Import → Upload → Replace spreadsheet) and in LibreOffice Calc; every function used exists in both.

Sheet `Events` holds the sample data (A code, B title, C capacity, D taken, E status).
Sheet `Requests` is the app: one row per request, typed in columns B-D; E-G are the outputs, H-N helpers.
Row 2 is shown; every row r uses the same formulas with r and r-1.

| Column | Meaning | Formula (row 2) |
| --- | --- | --- |
| E | status (the rules in order) | `=IF(NOT(H2),"invalid_request",IF(NOT(I2),"invalid_seats",IF(NOT(J2),"unknown_event",IF(K2,"duplicate",IF(L2<>"open","event_closed",IF(D2>M2,"not_enough_seats","confirmed"))))))` |
| F | message | `=IF(E2="confirmed","Reserved "&D2&" seat(s) for "&C2&". Seats left: "&(M2-D2)&".",IF(E2="invalid_request","Enter a request ID: 1-20 letters, digits or hyphens.",IF(E2="invalid_seats","Choose 1 to 4 seats (a whole number).",IF(E2="unknown_event","Unknown event code. Choose E1, E2 or E3.",IF(E2="duplicate","Request "&B2&" is already confirmed. Nothing was changed.",IF(E2="event_closed","Event "&C2&" is closed. No seats can be reserved.","Only "&M2&" seat(s) left for "&C2&". Choose fewer seats or another event."))))))` |
| G | seats_left | `=IF(OR(E2="invalid_request",E2="invalid_seats",E2="unknown_event"),"",IF(E2="confirmed",M2-D2,M2))` |
| H | id_ok: 1-20 of A-Z a-z 0-9 - | `=IF(OR(LEN(B2)<1,LEN(B2)>20),FALSE(),SUMPRODUCT(--ISERROR(FIND(MID(UPPER(B2),ROW(INDIRECT("1:"&LEN(B2))),1),"ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-")))=0)` |
| I | seats_ok: whole number 1-4 | `=IF(ISNUMBER(D2),AND(D2=INT(D2),D2>=1,D2<=4),FALSE())` |
| J | event_found (case-sensitive) | `=SUMPRODUCT(--EXACT(Events!$A$2:$A$4,C2))>0` |
| K | duplicate: same ID confirmed above | `=SUMPRODUCT(EXACT($B$1:B1,B2)*($E$1:E1="confirmed"))>0` |
| L | event_status | `=IF(J2,INDEX(Events!$E$2:$E$4,MATCH(C2,Events!$A$2:$A$4,0)),"")` |
| M | left_before: capacity - taken - seats confirmed above | `=IF(J2,INDEX(Events!$C$2:$C$4,MATCH(C2,Events!$A$2:$A$4,0))-INDEX(Events!$D$2:$D$4,MATCH(C2,Events!$A$2:$A$4,0))-SUMIFS($N$1:N1,$C$1:C1,C2),"")` |
| N | confirmed_seats (feeds M of later rows) | `=IF(E2="confirmed",D2,0)` |

Row 3 onwards: ranges such as `$B$1:B2` grow with the row, so each request sees only the requests above it.
That is how the sheet keeps state without a script: the seats left are recomputed from the request log.
