/*
 * Отвес · the price calculator's numbers and rules, without the page. The same prices stand in the services
 * list in index.html; tests/price.test.mjs fails when the two disagree. All sums are whole euros, labour only.
 */
(function (root, make) {
  if (typeof module !== 'undefined' && module.exports) module.exports = make(); else root.PriceCore = make();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var DEPOSIT = 0.3;

  // service: which visit in config.js the job needs. area: the slider, for jobs priced by size.
  var JOBS = {
    full: {
      name: 'Цялостен ремонт', service: 'visit', extras: ['heat', 'niche', 'road'],
      area: { label: 'Площ на банята', min: 2, max: 12, step: 0.5, start: 5 },
      sum: function (m) { return 3900 + Math.max(0, m - 4) * 650; },
      days: function (m) { return String(18 + Math.max(0, Math.ceil(m - 6))); },
    },
    shower: { name: 'Душ вместо вана', service: 'small', extras: ['niche', 'road'], sum: function () { return 1400; }, days: function () { return '5–6'; } },
    toilet: { name: 'Отделна тоалетна', service: 'visit', extras: ['road'], sum: function () { return 1900; }, days: function () { return '7–8'; } },
    tiles: {
      name: 'Само плочки', service: 'small', extras: ['road'],
      area: { label: 'Плочки по пода и стените', min: 5, max: 60, step: 1, start: 20 },
      sum: function (m) { return m * 38; },
      days: function (m) { return String(Math.ceil(m / 4)); },
    },
    pipes: { name: 'Нова ВиК инсталация', service: 'small', extras: ['road'], sum: function () { return 650; }, days: function () { return '2'; } },
  };

  var EXTRAS = {
    heat: { name: 'Подово отопление', perM2: 60 },
    niche: { name: 'Ниша в душа с осветление', flat: 180 },
    road: { name: 'Банята е в Марково', line: 'Път до Марково', flat: 30 },
  };

  function money(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0€'; }
  function metres(m) { return String(m).replace('.', ',') + '\u00a0м²'; }
  function clampArea(job, value) {
    var a = JOBS[job].area;
    if (!a) return 0;
    var n = parseFloat(value);
    return isFinite(n) ? Math.min(a.max, Math.max(a.min, n)) : a.start;
  }
  function extraSum(id, area) { var x = EXTRAS[id]; return x.flat || Math.round(x.perM2 * area); }

  function estimate(o) {
    var job = JOBS[o.job];
    var area = clampArea(o.job, o.area);
    var picked = job.extras.filter(function (id) { return (o.extras || []).indexOf(id) !== -1; });
    var lines = [{ name: job.name + (job.area ? ', ' + metres(area) : ''), sum: Math.round(job.sum(area)) }];
    picked.forEach(function (id) { lines.push({ name: EXTRAS[id].line || EXTRAS[id].name, sum: extraSum(id, area) }); });
    var from = lines.reduce(function (s, l) { return s + l.sum; }, 0);
    var words = lines.map(function (l, i) { return i ? l.name[0].toLowerCase() + l.name.slice(1) : l.name.replace(/\u00a0/g, ' '); });
    return {
      from: from, lines: lines, days: job.days(area), deposit: Math.round(from * DEPOSIT), service: job.service, area: area,
      note: words.join(', ') + '. Сметка от сайта: от ' + money(from),
    };
  }

  return { JOBS: JOBS, EXTRAS: EXTRAS, estimate: estimate, extraSum: extraSum, money: money, metres: metres };
}));
