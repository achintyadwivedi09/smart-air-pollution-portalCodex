# Testing evidence

Run on 2026-08-13 using `node --test backend/tests`.

| Test | Expected result |
| --- | --- |
| Complete reading | Accepted by the schema |
| Missing PM2.5 | Rejected safely |
| Negative CO | Rejected safely |
| PM2.5 breach | Critical status and alert |

The terminal output from the same command is the source of truth for exact pass/fail results. Capture a dashboard screenshot only after opening the locally running portal; no screenshots have been fabricated or included.
