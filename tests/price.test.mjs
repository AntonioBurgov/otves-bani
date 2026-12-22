import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Price = require('../assets/js/price-core.js');
const Core = require('../assets/js/booking-core.js');
const config = require('../assets/js/config.js');
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const from = (job, area, extras = []) => Price.estimate({ job, area, extras }).from;

test('a full renovation costs what the services list says, and 650 € per m² above 4', () => {
  assert.equal(from('full', 2), 3900);
  assert.equal(from('full', 4), 3900);
  assert.equal(from('full', 4.5), 4225);
  assert.equal(from('full', 6), 5200);
  assert.equal(from('full', 12), 9100);
});

test('tiles are priced by the square metre; the fixed jobs ignore the area', () => {
  assert.equal(from('tiles', 20), 760);
  for (const area of [undefined, 3, 99]) {
    assert.equal(from('shower', area), 1400);
    assert.equal(from('toilet', area), 1900);
    assert.equal(from('pipes', area), 650);
  }
});

test('extras add up, and one that does not belong to the job is ignored', () => {
  assert.equal(from('full', 5, ['heat', 'niche', 'road']), 4550 + 300 + 180 + 30);
  assert.equal(from('shower', 0, ['heat', 'niche']), 1400 + 180);
  assert.equal(from('pipes', 0, ['niche', 'road']), 650 + 30);
});

test('the lines always sum to the total, and the deposit is 30 %', () => {
  for (const job of Object.keys(Price.JOBS)) {
    const e = Price.estimate({ job, area: 7.5, extras: Object.keys(Price.EXTRAS) });
    assert.equal(e.lines.reduce((s, l) => s + l.sum, 0), e.from);
    assert.equal(e.deposit, Math.round(e.from * 0.3));
  }
});

test('an area outside the slider, or not a number, is brought back inside it', () => {
  assert.equal(from('full', 500), 9100);
  assert.equal(from('tiles', -4), 190);
  assert.equal(from('full', 'abc'), from('full', Price.JOBS.full.area.start));
});

test('days: 18 up to 6 m², one more for every m² above', () => {
  const days = (job, area) => Price.estimate({ job, area }).days;
  assert.equal(days('full', 6), '18');
  assert.equal(days('full', 6.5), '19');
  assert.equal(days('full', 9), '21');
  assert.equal(days('shower'), '5–6');
  assert.equal(days('tiles', 20), '5');
});

test('the note fits the booking and names the job, the area, the extras and the sum', () => {
  for (const job of Object.keys(Price.JOBS)) {
    const e = Price.estimate({ job, area: 12, extras: Object.keys(Price.EXTRAS) });
    assert.ok(e.note.length <= 300, `${e.note.length}`);
    assert.ok(Core.service(config, e.service), e.service);
  }
  const { note } = Price.estimate({ job: 'full', area: 4.5, extras: ['heat'] });
  assert.equal(note, 'Цялостен ремонт, 4,5 м², подово отопление. Сметка от сайта: от 4\u00a0495\u00a0€');
});

test('the page says the same prices as the calculator', () => {
  const plain = html.replace(/\u00a0/g, ' ');
  for (const [job, price] of [['full', 'от 3 900 €'], ['shower', 'от 1 400 €'], ['toilet', 'от 1 900 €'], ['tiles', '38 € / м²'], ['pipes', 'от 650 €']]) {
    assert.ok(plain.includes(`<span>${Price.JOBS[job].name}</span><b>${price}</b>`), job);
  }
  assert.match(plain, /до 6 м² от 5 200 €/);
  assert.match(plain, /Марково, \+30 €/);
  assert.match(plain, /30 % при подписване/);
});
