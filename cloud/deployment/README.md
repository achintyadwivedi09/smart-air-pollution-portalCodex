# Deployment plan

The portal currently uses `cloud/database/readings.json` as a transparent local development persistence adapter. This is intentionally labelled local; no cloud deployment is claimed.

For a verified cloud deployment: create a Supabase Postgres project, apply `../database/schema.sql`, replace the JSON adapter with the Supabase client configured from environment variables, then deploy the Node server to Render/Railway. Record the deployed URL and dashboard/database screenshots only after verification.
