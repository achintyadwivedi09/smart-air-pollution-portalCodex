-- Supabase/PostgreSQL schema. Apply only after configuring a real project.
create table if not exists sensor_readings (
  id uuid primary key default gen_random_uuid(), sensor_id text not null, location text not null,
  timestamp timestamptz not null, pm25 numeric not null check (pm25 >= 0), pm10 numeric not null check (pm10 >= 0),
  co numeric not null check (co >= 0), no2 numeric not null check (no2 >= 0), so2 numeric not null check (so2 >= 0), o3 numeric not null check (o3 >= 0),
  temperature numeric, humidity numeric, status text not null default 'valid'
);
create index if not exists sensor_readings_location_timestamp_idx on sensor_readings (location, timestamp desc);
