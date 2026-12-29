# Today Signal

Computes "which stocks look likely to rise today" using KIS API supply/volume
data. This is the signal-generation brain that feeds `kis-trader`'s live trading.

Tech: Next.js 16 (App Router) + React 19, TypeScript scripts run via `tsx`.

## Commands

- `npm run dev` — dashboard showing today's picked signals
- `npm run build` / `npm run start`
- `npm run lint`
- `npm run data:update` — runs `scripts/collect-data.ts`, scores and selects today's
  candidates
- `npm run short:balance` — runs `scripts/collect-short-balance.ts`, collects
  short-selling balance risk data
- `npm run data:verify` — runs `scripts/verify-signals.ts`, validates generated
  signal data

## Data flow

1. `scripts/collect-data.ts` scores candidates via the KIS API (institutional/
   foreign net-buying streaks, volume already exceeding prior day's total, etc.).
2. Final picks are written to `public/data/today_signal.json`
   (`public/data/short_balance.json` and `public/data/history/` hold related data).
3. **Critical**: the external `scheduler` project copies `today_signal.json` into
   `c:/github/kis-trader/data/today/today_signal.json` — that copy is what the live trader actually
   consumes.

## Gotchas

- The JSON field names/shape in `today_signal.json` are a contract with
  `kis-trader` — changing them without updating the consumer side breaks live
  trading. Check both projects together.
- If `kis-trader` is trading on stale picks, the problem is usually the shuttle
  step (`scheduler`'s `run-today-signal.mjs`, file permissions/paths), not this
  project's data generation.
- Zero recommended stocks is often correct behavior (a "하락장 필터" / down-market
  filter suppressing picks), not necessarily a bug — check collection logs first.
