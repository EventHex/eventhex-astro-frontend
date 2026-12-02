# Repository instructions

- Treat `docs/BRAND_METRICS.md` and `src/data/brandMetrics.ts` as the single source of truth for EventHex quantitative brand claims.
- Read `docs/DESIGN_SYSTEM_V5.md` before changing visual components.
- Import `BRAND_METRICS` from `src/data/brandMetrics.ts`; do not add inline hardcoded brand metrics anywhere in `src/`.
- When metrics change, update the docs and typed source together, then run `npm test` and `npm run build`.
