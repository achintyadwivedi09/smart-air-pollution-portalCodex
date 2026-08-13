# Architecture and cloud mapping

```text
Sensor simulator / IoT device
        -> POST /api/readings
        -> validation + threshold evaluation
        -> persistence adapter
        -> GET /api/dashboard
        -> responsive monitoring dashboard
```

The shipped implementation uses a JSON persistence adapter at `cloud/database/readings.json` so it can run locally without credentials. It is not claimed as cloud deployment. `cloud/database/schema.sql` supplies a PostgreSQL/Supabase migration schema; `cloud/deployment/README.md` records the safe verification steps before making a cloud claim.

Security: no credentials are embedded; configuration is represented by `cloud/config/.env.example`. Scalability: the API, validation/model, persistence and dashboard layers are separate, so the adapter can be replaced without altering the UI contract.
