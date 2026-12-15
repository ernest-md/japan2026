const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || '../.qa/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ ...(process.env.CHROMIUM ? {executablePath:process.env.CHROMIUM} : {channel:'chrome'}), headless:true });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const base = process.env.BASE_URL || 'http://localhost:8080/';
    const visit = view => page.goto(base + (view?'#'+view:''), { waitUntil: 'domcontentloaded' });
    await visit('');
    await page.locator('#jd-title').waitFor();
    assert.equal(await page.locator('#jd-day option').count(), 23);
    assert(await page.locator('.jd-gallery img').count()>0);
    await page.locator('.jd-gallery img').first().waitFor({state:'visible'});
    await page.waitForFunction(()=>document.querySelector('.jd-gallery img')?.naturalWidth>0);
    assert(await page.locator('#jd-map-view .jd-pin').count()>=3);
    const allPins=await page.locator('#jd-map-view .jd-pin').count();
    await page.locator('#jd-map-leg').selectOption('0');
    assert.equal(await page.locator('#jd-map-view .jd-pin').count(),2);
    assert(allPins>2);
    const selectedUrl=new URL(await page.locator('#jd-map-open').getAttribute('href'));
    assert.equal(selectedUrl.hostname,'www.google.com');
    assert.match(selectedUrl.searchParams.get('origin'),/Kansai/);
    await page.locator('.jd-photo-button').first().click();
    assert(await page.locator('#photo-dialog').isVisible());
    assert.match(await page.locator('#photo-source').getAttribute('href'),/wikimedia/);
    await page.locator('.close-dialog').click();

    await visit('ruta');
    await page.locator('.destination').first().waitFor();
    assert.equal(await page.locator('.destination').count(), 7);
    assert.match(await page.locator('.destination').filter({hasText:'30 dic — 4 ene'}).innerText(),/no está confirmado para el día 9/);
    const overviews=await page.evaluate(()=>window.ITINERARIES[0].days.filter(d=>['2027-01-09','2027-01-10'].includes(d.date)));
    assert.match(overviews[0].lines.join(' '),/Noche en Osaka/);
    assert.doesNotMatch(overviews[0].lines.join(' '),/noche es en Kioto/i);
    assert.match(overviews[1].lines.join(' '),/Noche en Kioto \(por confirmar\)/);
    await visit('dias/2027-01-09');
    const day = page.locator('#day-2027-01-09');
    assert.match(await day.locator('.jd-sleep').innerText(), /Osaka/);
    assert.equal(await day.locator('.jd-hotel').count(),0);
    await visit('dias/2027-01-10');
    assert.match(await page.locator('#day-2027-01-10 .jd-sleep').innerText(),/por confirmar/i);
    await visit('dias/2027-01-09');
    const routes=await day.locator('.jd-leg a.jd-map').evaluateAll(as=>as.map(a=>a.href));
    assert.equal(routes.length,5);
    assert(routes.every(h=>new URL(h).hostname==='www.google.com'));
    await day.getByText('Notas del día').click();
    await day.locator('textarea').fill('Prueba de persistencia');
    await page.reload({ waitUntil: 'domcontentloaded' });
    assert.equal(await day.locator('textarea').inputValue(), 'Prueba de persistencia');
    await visit('mapa/15');
    await page.locator('#jd-title').waitFor();
    assert.match(await page.locator('#jd-title').innerText(), /Shirakawa-go/);
    await page.locator('#jd-day').selectOption('2027-01-10');
    await page.waitForURL('**/#dias/2027-01-10');
    await page.locator('#day-2027-01-10').waitFor();
    assert.match(await page.locator('.jd-sleep').innerText(), /por confirmar/);
    await page.locator('.jd-controls').getByRole('link',{name:/Día siguiente/}).click();
    await page.waitForURL('**/#dias/2027-01-11');
    await page.locator('#day-2027-01-11').waitFor();
    assert.match(await page.locator('#jd-title').innerText(), /Fushimi/);
    await visit('alojamientos');
    assert.equal(await page.locator('.stay').count(), 7);
    await page.locator('a[href="#stay-kyoto"]').click();
    assert.equal(await page.locator('.stay').count(), 7);
    await page.locator('#stay-kyoto input').first().fill('Apartamento de prueba');
    await page.reload({ waitUntil: 'domcontentloaded' });
    assert.equal(await page.locator('#stay-kyoto input').first().inputValue(), 'Apartamento de prueba');
    await visit('documentos');
    for (const link of await page.locator('.source a').all()) {
      const url = await link.getAttribute('href');
      assert((await page.request.get(new URL(url, page.url()).href)).ok());
    }
    for (const view of ['ruta', 'mapa', 'dias', 'alojamientos', 'reservas', 'favoritos', 'documentos']) {
      await visit(view);
      await page.waitForFunction(v=>document.body.dataset.view===(v==='mapa'?'dias':v),view);
      assert(!(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)), view);
    }
    for(const width of [320,1440]){
      await page.setViewportSize({width,height:844});
      for(const date of ['2026-12-30','2027-01-05','2027-01-09','2027-01-13','2027-01-14','2027-01-15','2027-01-18','2027-01-21']){
        await visit('dias/'+date);
        await page.locator('#day-'+date).waitFor();
        assert(await page.locator('a.jd-map').count()>0,date);
        assert(await page.locator('.jd-gallery img').count()>0,date);
        assert(await page.locator('#jd-map-view .jd-pin').count()>0,date);
        assert(!(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)),date+' at '+width);
      }
    }
    await visit('dias/2027-01-18');
    const odaiba=page.locator('#day-2027-01-18');
    await odaiba.waitFor();
    assert.match(await odaiba.locator('.jd-leg').nth(2).innerText(),/Daiba 1-chōme/);
    const bayUrl=new URL(await odaiba.locator('.jd-leg').nth(2).locator('a.jd-map').getAttribute('href'));
    assert.equal(bayUrl.searchParams.get('waypoints').split('|').length,3);
    assert.match(bayUrl.searchParams.get('waypoints'),/DECKS/);
    assert.match(await odaiba.locator('.jp-logistics').innerText(),/DiverCity.*18 y 19 de enero/);
    await visit('dias/2027-01-13');
    const hida = page.locator('#day-2027-01-13');
    await hida.waitFor();
    assert.match(await hida.locator('.jd-leg').first().innerText(),/Hida 25/);
    assert.match(await hida.locator('.jd-leg').first().innerText(),/08:31 → 12:14/);
    assert.match(await page.locator('.jp-logistics').innerText(),/Vía Nagoya/);
    await page.goto(base+'#dias/2027-01-15');
    await page.locator('#day-2027-01-15').waitFor();
    assert.match(await page.locator('.jp-logistics').innerText(),/Nagoya/);
    const quick=page.locator('.jp-current');
    const before=await quick.innerText();
    await page.getByRole('button',{name:'Marcar tramo hecho'}).click();
    assert.notEqual(await quick.innerText(),before);
    await page.getByRole('button',{name:'Deshacer último'}).click();
    assert.equal(await quick.innerText(),before);
    assert.deepEqual(errors, []);
    console.log('PASS: home, agenda, map, local notes and hotels, downloads and mobile layout.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
