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
assert.match(plan.days.find(day => day.date === '2027-01-09').lines.at(-1), /Osaka/);
for (const source of sources) assert(fs.existsSync('DOCS/' + source), source);
for (const day of plan.days) {
  assert(!day.photo || photos[day.photo], day.date);
  for (const id of day.places) assert(places[id], id);
}
for (const photo of Object.values(photos)) assert(fs.existsSync(photo.src) && photo.credit && photo.license);
console.log('PASS: itinerary, stays, source documents, map points and photo references.');
require('../assets/daily-data');
require('../assets/daily');
const {days,maps} = window.JapanDaily;
assert.deepEqual(days.map(d=>d[0]), plan.days.map(d=>d.date));
assert.equal(days.filter(d=>d[2]).length,22);
assert.match(days.find(d=>d[0]==='2027-01-10')[2],/por confirmar/);
assert.equal(days.find(d=>d[0]==='2027-01-15')[2],'Tokio');
assert(!JSON.stringify(days).includes('PokéPark'));
for(const [date,title,sleep,region,legs,refs] of days){
  assert(legs.length > 0 && refs.length > 0,date);
  for(const [label,mode,list] of legs){
    const stops=list.split('|');
    const u=new URL(maps(mode,stops));
    assert.equal(u.host,'www.google.com',label);
    assert.equal(u.searchParams.get('api'),'1',label);
    if(mode==='place'){assert(u.searchParams.get('query'));continue}
    assert(u.searchParams.get('destination'),label);
    assert.equal(u.searchParams.get('travelmode'),mode,label);
    assert((u.searchParams.get('waypoints')||'').split('|').length<=3,label);
    assert(mode!=='transit'||stops.length<=2,label);
  }
}
console.log('PASS: all 23 daily routes, overnight bases and mobile-safe Maps URLs.');
require('../assets/daily-points');
require('../assets/daily-visual');
const visual=window.JapanDailyVisual;
assert.equal(visual.photos.length,days.length);
for(let i=0;i<days.length;i++){
  const [date,,,,legs]=days[i];
  assert(visual.photos[i].length>0,date+' without photos');
  for(const key of visual.photos[i]) assert(photos[key] && fs.existsSync(photos[key].src),key);
  for(const [, , raw] of legs)for(const p of raw.split('|')){
    const pt=visual.coords(p);
    assert(pt && pt.length===2 && pt.every(Number.isFinite),p);
  }
}
console.log('PASS: each day has locally available photos and all stops have map positions.');
global.document={addEventListener(){}};
for(const file of ['daily-today','daily-logistics','offline-card'])require('../assets/'+file);
assert.equal(window.JapanToday.targetDate(new Date('2027-01-08T15:05:00Z')),'2027-01-09');
assert.equal(window.JapanToday.targetDate(new Date('2026-12-01T00:00:00Z')),'2026-12-30');
assert.equal(window.JapanToday.targetDate(new Date('2027-02-01T00:00:00Z')),'2027-01-21');
assert.equal(window.JapanToday.flex.length,days.length);
assert(window.JapanLogistics.pending.some(x=>x[0]==='2027-01-10'));
assert(window.JapanLogistics.pending.some(x=>x[0]==='2027-01-21'));
const odaiba=days.find(x=>x[0]==='2027-01-18');
assert.match(odaiba[4][0][2],/Toyosu Market.*teamLab/);
assert.match(odaiba[4][2][2],/Daiba Station.*Statue of Liberty.*Marine Park.*DECKS.*Odaiba-kaihinkoen/);
assert(!JSON.stringify(odaiba[4]).includes('DiverCity'));
assert.match(window.JapanOfflineCard.build(odaiba),/デックス東京ビーチ/);
assert.match(window.JapanOfflineCard.build(odaiba),/pasarela cierra/);
const day13=days.find(x=>x[0]==='2027-01-13');
const direct=day13[4].filter(x=>x[1]==='transit');
assert.equal(direct.length,1);
assert.deepEqual(direct[0][2].split('|'),['Kyoto Station, Kyoto','Takayama Station, Gifu']);
assert.match(direct[0][3],/08:31 → 12:14.*andén 0/);
const hidaCard=window.JapanOfflineCard.build(day13,'');
assert.match(hidaCard,/Hida 25/);
assert.match(hidaCard,/Vía Nagoya/);
const day15=days.find(x=>x[0]==='2027-01-15')[4].filter(x=>x[1]==='transit');
assert.equal(day15.length,2);
assert(day15[0][2].endsWith('Nagoya Station, Nagoya'));
assert(day15[1][2].startsWith('Nagoya Station, Nagoya'));
for(const day of days){
  const html=window.JapanOfflineCard.build(day,'<test>');
  assert(html.includes('Ficha sin conexión') && html.includes('Dónde dormimos'));
  assert(html.includes('lang="ja"') && html.includes('&lt;test&gt;'));
  assert(!html.includes('<test>') && !/<(?:script|link|img|iframe)\b/i.test(html));
}
console.log('PASS: Japan time, 23 compact plans and offline files, key pending checks and Nagoya transfers.');
