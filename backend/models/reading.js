const { randomUUID } = require('crypto');
const { cityByName } = require('./cities');
const POLLUTANTS = ['pm25', 'pm10', 'co', 'no2', 'so2', 'o3'];
const OPTIONAL_NUMBERS = ['temperature', 'humidity'];

function validateReading(payload) {
  const errors = [];
  if (!payload || typeof payload !== 'object') return { valid: false, errors: ['Body must be a JSON object.'] };
  for (const field of ['sensor_id', 'location', 'timestamp']) {
    if (!payload[field] || typeof payload[field] !== 'string') errors.push(`${field} is required.`);
  }
  if (payload.timestamp && Number.isNaN(Date.parse(payload.timestamp))) errors.push('timestamp must be an ISO-8601 date.');
  const city = cityByName(payload.location);
  if (payload.location && !city) errors.push('location must be one of the five supported demo cities.');
  if (city && payload.sensor_id && payload.sensor_id !== city.sensor_id) errors.push(`sensor_id must match ${city.sensor_id} for ${city.name}.`);
  for (const field of POLLUTANTS) {
    if (!Number.isFinite(Number(payload[field])) || Number(payload[field]) < 0) errors.push(`${field} must be a non-negative number.`);
  }
  for (const field of OPTIONAL_NUMBERS) {
    if (payload[field] != null && (!Number.isFinite(Number(payload[field])) || Number(payload[field]) < 0)) errors.push(`${field} must be a non-negative number when supplied.`);
  }
  if (errors.length) return { valid: false, errors };
  const reading = { id: payload.id || randomUUID(), sensor_id: payload.sensor_id.trim(), location: city.name, timestamp: new Date(payload.timestamp).toISOString(), status: 'valid' };
  [...POLLUTANTS, ...OPTIONAL_NUMBERS].forEach(field => { if (payload[field] != null) reading[field] = Number(payload[field]); });
  return { valid: true, reading };
}

module.exports = { POLLUTANTS, validateReading };
