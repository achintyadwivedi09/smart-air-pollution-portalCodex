const { CITIES, cityByName } = require('../models/cities');
const round = (value, digits = 0) => Number(value.toFixed(digits));
function buildReading({ location, timestamp = new Date().toISOString() } = {}) {
  const city = cityByName(location) || CITIES[Math.floor(Math.random() * CITIES.length)];
  const hour = new Date(timestamp).getHours();
  const trafficWave = hour >= 7 && hour <= 10 ? 1.22 : hour >= 17 && hour <= 21 ? 1.3 : hour >= 1 && hour <= 5 ? .88 : 1;
  const variation = 1 + (Math.random() - .5) * .16;
  const particulate = city.profile.pm25 * trafficWave * variation;
  return {
    sensor_id: city.sensor_id, location: city.name, timestamp,
    pm25: round(particulate), pm10: round(particulate * 1.85 + city.profile.pm10 * .18 * variation),
    no2: round(city.profile.no2 * trafficWave * variation), co: round(city.profile.co * trafficWave * variation, 2),
    so2: round(city.profile.so2 * variation), o3: round(city.profile.o3 * (hour >= 11 && hour <= 16 ? 1.18 : .9) * variation),
    temperature: round(city.profile.temperature + Math.sin((hour - 8) / 24 * Math.PI * 2) * 3 + (Math.random() - .5) * 1.5, 1),
    humidity: round(city.profile.humidity - Math.sin((hour - 8) / 24 * Math.PI * 2) * 8 + (Math.random() - .5) * 5)
  };
}
function seededReadings() { const readings = []; for (const city of CITIES) for (let i = 95; i >= 0; i--) readings.push({ id: `demo-${city.id}-${i}`, ...buildReading({ location: city.name, timestamp: new Date(Date.now() - i * 30 * 60_000).toISOString() }) }); return readings; }
module.exports = { buildReading, seededReadings };
