# Low-code build: formulas of `smart-campus-checker.xlsx`

A Google Sheets (free) build of the Week 12 contract. Sheet `Check` holds the inputs (B3 start, B4 durationMinutes,
B5 roomBlocked as a yes / no drop-down, B6 now), the three outputs (B9 isAvailable, B10 reasonCode, B11 message) and
helper cells (B14-B18). Sheet `Bookings` holds B1 10:00-11:00 and B2 14:00-15:00 (D and E turn the text into
minutes). No script, no macro, no connector: formulas only, and nothing writes to `Bookings`.

The rules are in the order of the contract: `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available`.

## `Check!B14` - startMin

```text
=IFERROR(IF(AND(LEN(B3)=5,MID(B3,3,1)=":",ISERROR(FIND("-",B3)),ISERROR(FIND("+",B3)),VALUE(LEFT(B3,2))<24,VALUE(RIGHT(B3,2))<60),VALUE(LEFT(B3,2))*60+VALUE(RIGHT(B3,2)),""),"")
```

## `Check!B15` - nowMin

```text
=IFERROR(IF(AND(LEN(B6)=5,MID(B6,3,1)=":",ISERROR(FIND("-",B6)),ISERROR(FIND("+",B6)),VALUE(LEFT(B6,2))<24,VALUE(RIGHT(B6,2))<60),VALUE(LEFT(B6,2))*60+VALUE(RIGHT(B6,2)),""),"")
```

## `Check!B16` - durNum

```text
=IFERROR(IF(ISNUMBER(B4),B4,IF(ISERROR(FIND("e",LOWER(B4))),VALUE(TRIM(B4)),"")),"")
```

## `Check!B17` - endMin

```text
=IF(OR(B14="",B16=""),"",B14+B16)
```

## `Check!B18` - overlapCount

```text
=IF(B17="","",SUMPRODUCT((B14<Bookings!$E$2:$E$3)*(B17>Bookings!$D$2:$D$3)))
```

## `Check!B10` - reasonCode

```text
=IF(OR(B14="",B15="",B16=""),"invalid_time",IF(OR(B16<>INT(B16),B16<=0,B17>1440),"invalid_time",IF(B14<=B15,"past_time",IF(B16>120,"too_long",IF(B5="yes","room_blocked",IF(B18>0,"overlap","available"))))))
```

## `Check!B9` - isAvailable

```text
=B10="available"
```

## `Check!B11` - message

```text
=IF(B10="available","Room A-101 is available "&TEXT(INT(B14/60),"00")&":"&TEXT(MOD(B14,60),"00")&"-"&TEXT(INT(B17/60),"00")&":"&TEXT(MOD(B17,60),"00")&".",IF(B10="past_time","Choose a start time later than now.",IF(B10="too_long","A booking can last at most 120 minutes.",IF(B10="room_blocked","Room A-101 is blocked.",IF(B10="overlap","Overlaps the booking "&IF(AND(B14<Bookings!$E$2,B17>Bookings!$D$2),Bookings!$B$2&"-"&Bookings!$C$2,Bookings!$B$3&"-"&Bookings!$C$3)&".",IF(OR(B14="",B15=""),"Enter the time as HH:MM, for example 11:30.",IF(B16="","Enter a duration from 1 to 120 minutes.",IF(OR(B16<>INT(B16),B16<=0),"Enter a duration from 1 to 120 minutes.","The booking would end after 24:00. Choose an earlier start or a shorter duration.")))))))))
```

## `Bookings!D2:E3` - the bookings in minutes

```text
D2 =VALUE(LEFT(B2,2))*60+VALUE(RIGHT(B2,2))
E2 =VALUE(LEFT(C2,2))*60+VALUE(RIGHT(C2,2))     (rows 2 and 3, copied down)
```
