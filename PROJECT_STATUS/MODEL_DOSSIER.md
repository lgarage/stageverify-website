# Model dossier

Running log of task types and cheapest-model recommendations for StageVerify website work.

| Date | Task type | Cheapest recommended model | Confidence | Notes |
|---|---|---|---|---|
| 2026-08-19 | Marketing-site UI/copy: add “Coming soon” note beside Request Demo CTAs | composer-2.5 | 0.92 | Local copy/layout only; existing `#demo` anchors stay; no email/form wiring |
| 2026-08-19 | Marketing-site UI: Request Demo click opens Coming soon dialog on desktop and mobile | composer-2.5 | 0.93 | Shared dialog + `data-demo-cta` intercept; no email/form wiring |
| 2026-08-19 | Deploy-status / production publish of Coming soon popup | composer-2.5 | 0.96 | Live site was still old copy; merge to master so GitHub Pages deploys |
| 2026-11-16 | Marketing-site pricing/copy: $79 per-location model, calculator, readiness examples, drop-language cleanup | composer-2.5 | 0.93 | Multi-file site.ts + calculator + verify scripts; Playwright UI gate |
| 2026-08-30 | Marketing-site UX/UI: restore homepage, revise calculator, customer-fit copy, and management analytics preview | composer-2.5 | 0.96 | Rule 97b local-only implementation; Sol assigns/verifies and composer edits; no commit or deploy |
| 2026-08-30 | Marketing-site UX/copy polish: calculator labels, How It Works, capabilities, hero mockup, management supporting copy | composer-2.5 | 0.94 | Rule 97b local-only; Sol assigns/verifies; no commit or deploy |
| 2026-08-30 | Marketing-site calculator: remove 25/50/75 selector; show full-cost savings opportunity | composer-2.5 | 0.95 | Rule 97b local-only; Sol assigns/verifies; no commit or deploy |
| 2026-08-30 | Marketing-site calculator: potential savings ceiling after $199 subscription | composer-2.5 | 0.94 | Rule 97b local-only; Sol assigns/verifies; no commit or deploy |
| 2026-09-01 | Marketing-site copy/UX: labor-lead hero, receiving-cost beat, 4 capabilities, shop-floor tone | composer-2.5 | 0.92 | Rule 97b local-only; Sol assigns/verifies; no commit or deploy |
| 2026-09-01 | Marketing-site copy polish: labor H2, HVAC-lead ICP, ceiling label, one coming-soon note | composer-2.5 | 0.95 | Rule 97b local-only; exact ship-approved swaps; Sol assigns/verifies; no commit or deploy |
| 2026-09-01 | Marketing-site copy polish: drop→delivery wording, hero labor lead-in, Office role cards | composer-2.5 | 0.94 | Rule 97b local-only; Sol assigns/verifies; no commit or deploy |
| 2026-09-02 | Marketing-site UX: real Request Demo form (Formspree) replacing coming-soon dialog | composer-2.5 | 0.93 | Rule 97b local-only; Sol assigns/verifies; static Formspree POST; no commit or deploy |
| 2026-11-20 | Marketing-site conversion/copy: disclaimer cleanup, setup local vs nationwide, founding pilot callout | composer-2.5 | 0.94 | verify:ui 1260 pass; Grok review SATISFIED |
| 2026-11-21 | Marketing-site IA simplification: pilot form, demoted calculator, shop workload, 8-section homepage | composer-2.5 | 0.95 | verify:ui 1068 pass; verify:calculator 93 pass; adversarial review doc; no merge |
| 2026-12-27 | Marketing-site homepage: calculator prominence, vendor staging copy, vendor job-list hero mockup | composer-2.5 | 0.97 | Rule 97b; Sol assigns/verifies; verify:ui 1217 pass; verify:calculator 58 pass; no merge or production deploy |
