const fs = require('fs/promises');
const path = require('path');

const dataFile = path.join(__dirname, '..', '..', 'cloud', 'database', 'readings.json');
async function ensureStore() { await fs.mkdir(path.dirname(dataFile), { recursive: true }); try { await fs.access(dataFile); } catch { await fs.writeFile(dataFile, '[]\n'); } }
async function all() { await ensureStore(); return JSON.parse(await fs.readFile(dataFile, 'utf8')); }
async function save(reading) { const readings = await all(); if (readings.some(item => item.id === reading.id)) { const error = new Error('A reading with this id already exists.'); error.statusCode = 409; throw error; } readings.push(reading); readings.sort((a, b) => Date.parse(a.timestamp) - Date.parse(b.timestamp)); await fs.writeFile(dataFile, `${JSON.stringify(readings, null, 2)}\n`); return reading; }
async function query({ location, hours = 24 } = {}) { const since = Date.now() - Number(hours) * 3600_000; return (await all()).filter(r => (!location || r.location === location) && Date.parse(r.timestamp) >= since); }
async function locations() { return [...new Set((await all()).map(r => r.location))].sort(); }
async function latestByCity() { const result = new Map(); for (const reading of await all()) if (!result.has(reading.location) || Date.parse(reading.timestamp) > Date.parse(result.get(reading.location).timestamp)) result.set(reading.location, reading); return [...result.values()]; }
module.exports = { save, query, locations, all, latestByCity };
