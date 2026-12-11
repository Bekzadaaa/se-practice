# Smart Campus Room Availability Checker (Week 13)

A React + TypeScript page (Vite) that tells a student whether the fictional room A-101 is free for
a requested start time and duration. The rules are in `src/booking.ts`, the input checks in
`src/validation.ts`, the result and its message in `src/checker.ts`. All data is fictional sample
data (bookings B1 10:00-11:00 and B2 14:00-15:00); there is no backend and no `.env`.

## Setup

Needs Node.js 18 or newer (tested on Node 22) and npm.

```text
cd week-13/app
npm install
```

## Run the tests

```text
npm test
```

`npm test` runs `vitest run` once over every `src/*.test.ts` file and prints the pass count.

## Run the page

```text
npm run dev
```

Open the address Vite prints (normally http://localhost:5173). `npm run build` type-checks and
builds into `dist/` (ignored by git).

## The 121-minute case (Week 13)

Start 11:30, duration 121 minutes, now 09:00: the result is Unavailable with the reason code
`too_long`, and the message names what was entered (121), the limit (120) and what to do.
