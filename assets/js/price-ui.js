'use strict';
/* Отвес · the calculator on the page: draws the choices from PriceCore, keeps the bill current,
   and hands the result to the booking link (data-book-service, data-book-note). */
{
  const { JOBS, EXTRAS, estimate, extraSum, money, metres } = PriceCore;
  const form = document.querySelector('#calc');
  const bill = document.querySelector('.bill');
  const $ = (s) => form.querySelector(s);
  const range = $('#area');
  const areas = {};            // each job remembers its own size
  let job = 'full';
  let timer;
  let total = '';

  // On a phone the bill is below the choices: while they are on screen without it, the bottom bar shows the price
  const bar = document.querySelector('.dock > a');
  const barText = bar.textContent;
  const barLink = bar.getAttribute('href');
  function drawBar() {
    const live = form.getBoundingClientRect().top < innerHeight * 0.6 && bill.querySelector('.sum').getBoundingClientRect().bottom > innerHeight - 70;
    const text = live ? total : barText;
    if (bar.textContent === text) return;
    bar.textContent = text;
    bar.classList.toggle('live', live);
    bar.setAttribute('href', live ? '#bill' : barLink);
  }
  addEventListener('scroll', drawBar, { passive: true });

  $('.jobs div').innerHTML = Object.entries(JOBS).map(([id, j]) =>
    `<label class="opt"><input type="radio" name="job" value="${id}"${id === job ? ' checked' : ''}>${j.name}</label>`).join('');
  $('.extras div').innerHTML = Object.entries(EXTRAS).map(([id, x]) =>
    `<label class="opt" data-extra="${id}"><input type="checkbox" name="extra" value="${id}">${x.name}<b></b></label>`).join('');

  function setJob(id) {
    job = id;
    const a = JOBS[id].area;
    $('.size').hidden = !a;
    if (a) {
      Object.assign(range, { min: a.min, max: a.max, step: a.step });
      range.value = areas[id] ?? a.start;
      $('.size label').textContent = a.label;
      const [low, high] = form.querySelectorAll('.size p span');
      low.textContent = metres(a.min);
      high.textContent = metres(a.max);
    }
    for (const row of form.querySelectorAll('[data-extra]')) row.hidden = !JOBS[id].extras.includes(row.dataset.extra);
  }

  function draw() {
    const extras = [...form.querySelectorAll('[name=extra]:checked')].map((x) => x.value);
    const e = estimate({ job, area: range.value, extras });
    if (JOBS[job].area) {
      areas[job] = range.value;
      $('.size output').textContent = metres(e.area);
      range.setAttribute('aria-valuetext', `${metres(e.area)}, от ${money(e.from)}`);
      const share = (e.area - range.min) / (range.max - range.min);
      range.style.setProperty('--fill', `calc(16px + ${share} * (100% - 32px))`);   // the middle of the thumb
    }
    for (const row of form.querySelectorAll('[data-extra]')) row.querySelector('b').textContent = `+${money(extraSum(row.dataset.extra, e.area))}`;
    const days = `${e.days} работни дни`;
    total = `от ${money(e.from)}`;
    bill.querySelector('.sum').textContent = total;
    drawBar();
    bill.querySelector('ul').innerHTML = e.lines.map((l) => `<li><span>${l.name}</span><b>${money(l.sum)}</b></li>`).join('');
    bill.querySelector('#bill-days').textContent = days;
    bill.querySelector('#bill-deposit').textContent = money(e.deposit);
    Object.assign(bill.querySelector('.cta').dataset, { bookService: e.service, bookNote: e.note });
    return `Ориентировъчна цена: от ${money(e.from)}, ${days}.`;
  }

  form.addEventListener('input', (ev) => {
    if (ev.target.name === 'job') setJob(ev.target.value);
    const text = draw();
    clearTimeout(timer);       // spoken once the choice has settled, not at every step of the slider
    if (ev.target !== range) timer = setTimeout(() => { document.querySelector('#bill-say').textContent = text; }, 500);
  });
  form.addEventListener('submit', (ev) => ev.preventDefault());
  // Coming back to the page, a browser may restore the old choices: start from what is really checked
  addEventListener('pageshow', () => { setJob(form.elements.job.value); draw(); });
  setJob(job);
  draw();
}
