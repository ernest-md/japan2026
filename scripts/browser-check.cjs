const assert = require('node:assert/strict');
const { chromium } = require('../.qa/node_modules/playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const visit = view => page.goto('http://localhost:8080/#' + view, { waitUntil: 'domcontentloaded' });
    await visit('ruta');
    await page.locator('.destination').first().waitFor();
    assert.equal(await page.locator('.destination').count(), 7);
    await visit('dias/2027-01-09');
    const day = page.locator('#day-2027-01-09[open]');
    assert.match(await day.innerText(), /Noche en Kioto/);
    await day.locator('textarea').fill('Prueba de persistencia');
    await page.reload({ waitUntil: 'domcontentloaded' });
    assert.equal(await day.locator('textarea').inputValue(), 'Prueba de persistencia');
    await visit('mapa/15');
    assert.match(await page.locator('#day-map-places').innerText(), /Shirakawa-go/);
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
      assert(!(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)), view);
    }
    assert.deepEqual(errors, []);
    console.log('PASS: home, agenda, map, local notes and hotels, downloads and mobile layout.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
