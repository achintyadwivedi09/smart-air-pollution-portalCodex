# IoT data skill

Accept JSON readings with sensor ID, location, ISO timestamp, PM2.5, PM10, CO, NO2, SO2 and O3. Reject missing, negative or non-numeric pollutant values with safe 422 responses. Keep timestamps in UTC ISO-8601 format and never silently mutate an invalid payload.
