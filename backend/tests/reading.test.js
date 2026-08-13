const test = require('node:test'); const assert = require('node:assert/strict'); const { validateReading } = require('../models/reading'); const { aqiFor, alertsFor } = require('../services/air-quality');
const sample = { sensor_id: 'AQ-DEL-01', location: 'New Delhi', timestamp: '2026-08-13T10:00:00.000Z', pm25: 42, pm10: 105, co: 1.2, no2: 58, so2: 20, o3: 43 };
test('accepts a complete valid sensor payload', () => { const result = validateReading(sample); assert.equal(result.valid, true); assert.equal(result.reading.location, 'New Delhi'); });
test('rejects a missing pollutant', () => { const result = validateReading({ ...sample, pm25: undefined }); assert.equal(result.valid, false); assert.match(result.errors.join(' '), /pm25/); });
test('rejects a negative pollutant', () => { assert.equal(validateReading({ ...sample, co: -1 }).valid, false); });
test('rejects an unsupported city or mismatched sensor', () => { assert.equal(validateReading({ ...sample, location: 'Central Delhi' }).valid, false); assert.equal(validateReading({ ...sample, sensor_id: 'AQ-OTHER-01' }).valid, false); });
test('creates an alert and severe status for a threshold breach', () => { const critical = { ...sample, pm25: 500 }; assert.equal(aqiFor(critical).label, 'Severe'); assert.equal(alertsFor([critical]).length, 1); });
