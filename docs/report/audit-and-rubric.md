# Audit, improvement log and rubric evidence

## Corrections made

| Audit finding | Correction | Evidence to capture |
| --- | --- | --- |
| Three unsupported locations | Added New Delhi, Mumbai, Prayagraj, Lucknow and Bengaluru with state, coordinates, dedicated sensor IDs and distinct generator profiles. | Cities screen and `GET /api/cities` |
| Custom score called AQI | Replaced it with CPCB-breakpoint sub-indices and the six official category labels; qualified as a demo calculation. | About screen and dashboard category |
| Simulated data could look live | Added persistent “SIMULATED IoT DATA” and “Not CPCB live monitoring” labels. | Any portal screenshot |
| One long anchor page | Reworked the interface into Dashboard, Live Monitoring, Historical Analytics, Alerts, Sensors, Cities and About views. | Navigation walkthrough |
| Always-online impression | Added ONLINE, WARNING and OFFLINE rules based on communication recency. | Sensors screen |
| Port conflict crash | Falls back from 3000 to 3001 with an explicit console notice. | Terminal output |

## CPCB methodology note

The portal uses CPCB published concentration breakpoints for PM2.5, PM10, NO2, O3, CO and SO2; the highest available sub-index is shown as the Demo AQI. CPCB's published methodology uses 24-hour averaging for PM2.5, PM10, NO2 and SO2, and 8-hour averaging for CO and O3. This demo uses generated readings and is never presented as official CPCB reporting. Source: [CPCB National Air Quality Index](https://www.cpcb.nic.in/displaypdf.php?id=bmF0aW9uYWwtYWlyLXF1YWxpdHktaW5kZXgvQWJvdXRfQVFJLnBkZg).

## Rubric-ready evidence

1. Requirements: PRD, this audit and the five-city implementation.
2. Syllabus/cloud: architecture document showing IoT-style ingestion, persistence and replaceable cloud boundary.
3. Design: About view and `docs/architecture/architecture.md`.
4. Vibe coding: five SKILL files and prompt log.
5. Functional completeness: city switching, simulator, alerts, health and history.
6. Cloud: honestly document local persistence; do not claim deployment without an actual configured provider.
7. UI/UX: capture Dashboard, Cities and mobile-width screenshots.
8. Innovation: correlated city profiles, recency health and threshold alerts.
9. Quality: run `node --test backend/tests/reading.test.js`.
10. Documentation: report, methodology, prompt log and screenshot checklist.
11. Presentation: demonstrate the seven views and the data flow in order.
