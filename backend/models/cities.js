const CITIES = [
  { id: 'new-delhi', name: 'New Delhi', state: 'Delhi', latitude: 28.6139, longitude: 77.2090, sensor_id: 'AQ-DEL-01', profile: { pm25: 118, pm10: 225, no2: 95, co: 1.8, so2: 24, o3: 52, temperature: 31, humidity: 48 } },
  { id: 'mumbai', name: 'Mumbai', state: 'Maharashtra', latitude: 19.0760, longitude: 72.8777, sensor_id: 'AQ-MUM-01', profile: { pm25: 52, pm10: 106, no2: 52, co: 0.9, so2: 16, o3: 43, temperature: 30, humidity: 76 } },
  { id: 'prayagraj', name: 'Prayagraj', state: 'Uttar Pradesh', latitude: 25.4358, longitude: 81.8463, sensor_id: 'AQ-PRY-01', profile: { pm25: 91, pm10: 171, no2: 68, co: 1.4, so2: 21, o3: 49, temperature: 34, humidity: 57 } },
  { id: 'lucknow', name: 'Lucknow', state: 'Uttar Pradesh', latitude: 26.8467, longitude: 80.9462, sensor_id: 'AQ-LKO-01', profile: { pm25: 78, pm10: 145, no2: 74, co: 1.2, so2: 20, o3: 45, temperature: 33, humidity: 55 } },
  { id: 'bengaluru', name: 'Bengaluru', state: 'Karnataka', latitude: 12.9716, longitude: 77.5946, sensor_id: 'AQ-BLR-01', profile: { pm25: 35, pm10: 71, no2: 38, co: 0.7, so2: 12, o3: 38, temperature: 26, humidity: 62 } }
];
const cityByName = name => CITIES.find(city => city.name.toLowerCase() === String(name).toLowerCase());
module.exports = { CITIES, cityByName };
