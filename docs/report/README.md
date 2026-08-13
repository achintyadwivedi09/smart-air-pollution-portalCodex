# Smart Air Pollution Monitoring Portal

## Objective

Demonstrate a clear IoT-style path from sensor reading to validated API, persistence and a presentable dashboard for current conditions, historical trends, sensor health and alerts.

## Run locally

Use Node.js 18 or later:

```powershell
node backend/server.js
```

Open the URL printed by the server. It normally uses `http://localhost:3000`; if that port is in use, it automatically starts on `http://localhost:3001` instead. The service seeds five required cities with distinct half-hour demo readings. Use **Generate simulated reading** to send a new generated reading through the same validation and persistence path as an IoT device.

## API

- `GET /api/health` — service health
- `GET /api/dashboard?location=Central%20Delhi&hours=24` — dashboard data
- `POST /api/readings` or `POST /api/sensor/readings` — validated sensor ingestion
- `POST /api/readings/simulate` — simulator ingestion

## Quality checks

```powershell
node --test backend/tests
```

The test suite covers valid payloads, missing values, negative values, status classification and threshold alerts. Manual UI checks: change location, change chart time range, simulate a reading, and stop the server to observe the error message.

## Thresholds and innovation

The Demo AQI uses CPCB published pollutant concentration breakpoints and the worst calculated sub-index. It is clearly labelled simulated because CPCB AQI requires prescribed rolling averaging periods that this demonstration does not claim to provide. Sensor health is **ONLINE** at ≤10 minutes, **WARNING** at ≤60 minutes and **OFFLINE** thereafter.

## Demo flow

1. Introduce the public-health monitoring problem and dashboard.
2. Explain simulator → API → validation → persistence → dashboard.
3. Filter by location and change the historical range.
4. Simulate a reading and show refreshed KPIs and alerts.
5. Show the status and sensor recency panel.
6. Run tests and explain that cloud configuration is documented but not falsely claimed as deployed.

## Known status

Completed locally: simulator, API, validation, JSON persistence, dashboard, alerts, history, filters, health checks and unit tests. Not completed/claimed: a live Supabase project or hosted deployment; follow `cloud/deployment/README.md` only after credentials and provider access are available.
