const assert = require('node:assert/strict');
const fs = require('node:fs');
global.window = {};
for (const name of ['final-plan', 'places', 'photos']) require('../assets/' + name);
const { ITINERARIES: [plan], TRIP_STAYS: stays, TRIP_SOURCES: sources, PLACES: places, PHOTOS: photos } = window;

assert.equal(plan.days.length, 23);
assert.equal(plan.days[0].date, '2026-12-30');
assert.equal(plan.days.at(-1).date, '2027-01-21');
assert.equal(stays.length, 7);
assert.equal(stays.reduce((sum, stay) => sum + stay[4], 0), 22);
assert.match(plan.days.find(day => day.date === '2027-01-09').lines.at(-1), /Kioto/);
for (const source of sources) assert(fs.existsSync('DOCS/' + source), source);
for (const day of plan.days) {
  assert(!day.photo || photos[day.photo], day.date);
  for (const id of day.places) assert(places[id], id);
}
for (const photo of Object.values(photos)) assert(fs.existsSync(photo.src) && photo.credit && photo.license);
console.log('PASS: itinerary, stays, source documents, map points and photo references.');
