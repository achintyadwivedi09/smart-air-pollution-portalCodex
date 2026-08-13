# Cloud architecture skill

Keep ingestion, validation, persistence and dashboard concerns separate. Use environment variables for real cloud credentials, never commit secrets, and only claim a provider deployment after it is verified. The local JSON adapter is development-only; `cloud/database/schema.sql` documents the PostgreSQL migration path.
