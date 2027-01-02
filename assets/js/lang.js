/* Английска версия. Речникът е D (български: английски, {} пази място за число или име).
   Българският сайт не се променя: преводът се пуска само при избран английски.
   Адрес с ?lang=en отваря направо английската версия, ?lang=bg българската. */
(() => {
const KEY = 'lang:otves-bani', ANCHORS = [["header.top .rail > a.cta", "before"]], NAME = 'отвес', AT = [];
const D = {
"Меню":"Menu",
"Към съдържанието":"Skip to content",
"Въпроси":"Questions",
"Доставка":"Delivery",
"Телефон":"Phone",
"Лични данни":"Personal details",
"безплатно":"free",
"Вечер":"Evening",
"Срок":"Time",
"Гаранция":"Warranty",
"Име":"Name",
"Назад":"Back",
"Затвори":"Close",
"Страницата":"This page",
"Затвори календара":"Close the calendar",
"Услуги":"Services",
"Виж цените":"See prices",
"Виж свободните часове":"See free times",
"Онлайн записване":"Online booking",
"Включи JavaScript за достъп до календара.":"Turn on JavaScript to use the calendar.",
"Картата се зарежда от Google Maps, когато стигнеш до нея. Google получава IP адреса ти.":"The map loads from Google Maps when you reach it. Google receives your IP address.",
"Демо · Снимки: Pexels · Искаш такъв сайт?":"Demo · Photos: Pexels · Want a site like this?",
"Сутрин":"Morning",
"Следобед":"Afternoon",
"Избираш час, оставяш име и телефон, готово. Това е демо и нищо не се изпраща.":"Pick a time, leave your name and phone, done. This is a demo and nothing is sent.",
"Избираш час, оставяш име и телефон, готово. Часовете са по българско време, плащаш на място.":"Pick a time, leave your name and phone, done. Times are in Bulgarian time and you pay on site.",
"Демото пази телефона и часа само в този браузър. Отказът премахва записа. Можеш също да изчистиш данните на сайта.":"The demo keeps your phone and booking in this browser only. Cancelling removes the entry. You can also clear the site data.",
"Данните за резервацията се записват в Google Calendar на салона. Имейлът служи за покана. За промяна или изтриване се свържи със салона.":"Booking details are saved in the salon’s Google Calendar. The email is used for the invitation. To change or delete them, contact the salon.",
"днес":"today",
"утре":"tomorrow",
"понеделник":"Monday",
"вторник":"Tuesday",
"сряда":"Wednesday",
"четвъртък":"Thursday",
"петък":"Friday",
"събота":"Saturday",
"неделя":"Sunday",
"Опитай отново":"Try again",
"Към календара":"To the calendar",
"Час при {}":"Book with {}",
"Работи от {} до {}":"Open from {} to {}",
"Зареждаме свободните часове…":"Loading free times…",
"Не успяхме да заредим календара. Провери връзката си.":"We couldn’t load the calendar. Check your connection.",
"Първи свободен час: {}, {}":"First free time: {}, {}",
"Предишните 7 дни":"Previous 7 days",
"Следващите 7 дни":"Next 7 days",
"Услуга":"Service",
"Свободни часове":"Free times",
"Имейл за покана (по желание)":"Email for the invitation (optional)",
"Бележка (по желание)":"Note (optional)",
"Остави това поле празно":"Leave this field empty",
"Запази часа":"Book this time",
"Който е свободен":"Anyone free",
"Няма свободни часове. Избери друга седмица{}.":"No free times. Choose another week{}.",
"или друг човек":"or another person",
"Избери ден и час":"Choose a day and time",
"Първият свободен: {}, {}":"First free: {}, {}",
"Въведи поне две букви за име.":"Enter at least two letters for the name.",
"Провери телефонния номер.":"Check the phone number.",
"Провери имейла.":"Check the email.",
"Провери данните.":"Check the details.",
"Записваме часа…":"Booking your time…",
"Този час вече не е свободен. Избери друг.":"This time has just been taken. Choose another.",
"Вече имаш два предстоящи часа с този телефон. Откажи единия, за да запишеш нов.":"You already have two upcoming bookings with this phone. Cancel one to make a new one.",
"Не получихме потвърждение. Провери резервацията със салона, преди да опиташ пак.":"We got no confirmation. Check your booking with the salon before you try again.",
"{} при {}":"{} with {}",
"Демо ·":"Demo ·",
"Часът е запазен!":"You’re booked!",
"Добави в календара":"Add to calendar",
"Откажи часа":"Cancel booking",
"Нов час":"New booking",
"Това е демо: часът остава само в този браузър, нищо не е изпратено.":"This is a demo: the booking stays in this browser only and nothing was sent.",
"Поканата идва на имейла ти. В нея има и връзка за отказ.":"The invitation is on its way to your email. It has a cancellation link too.",
"Запази часа в календара си, там е и връзката за отказ.":"Save the booking to your calendar, the cancellation link is there too.",
"Виж резервацията си":"See your booking",
"Часът е запазен. {}, {}":"You’re booked. {}, {}",
"Да откажем ли часа?":"Cancel this booking?",
"Да, откажи часа":"Yes, cancel it",
"Часът ще се освободи веднага за някой друг.":"The time will open up for someone else right away.",
"Отказваме часа…":"Cancelling…",
"Часът е отказан.":"The booking is cancelled.",
"Невалидна връзка или вече отказан час.":"The link is invalid or the booking is already cancelled.",
"Не успяхме да потвърдим отказа.":"We couldn’t confirm the cancellation.",
"Пн":"Mon",
"Вт":"Tue",
"Ср":"Wed",
"Чт":"Thu",
"Пт":"Fri",
"Сб":"Sat",
"Нд":"Sun",
"почивен ден":"day off",
"Пиши ни":"Write to us",
"{} · {} мин · {}":"{} · {} min · {}",
"Колко струва":"What the renovation",
"Иво":"Ivo",
"Какво ще правим?":"What shall we do?",
"Баня":"Bathroom",
"{} м²":"{} m²",
"Кършияка":"Karshiyaka",
"Каменица":"Kamenitsa",
"Цялостен ремонт на баня в Пловдив за 18 работни дни, от 3 900 €. Безплатен оглед, оферта до 48 часа, 5 години гаранция за течове.":"Full bathroom renovation in Plovdiv in 18 working days, from €3,900. Free site visit, a quote within 48 hours, 5-year leak warranty.",
"Отвес: ремонт на бани в Пловдив":"Otves: bathroom renovation in Plovdiv",
"Баня за 18 дни. Безплатен оглед, оферта до 48 часа.":"A bathroom in 18 days. Free site visit, a quote within 48 hours.",
"Отвес, начало":"Otves, home",
"Баня с голи стени и тръби, преди ремонта":"A bathroom with bare walls and pipes, before the renovation",
"Готовата баня: плочки, тоалетна, огледало със светлина и месингова лира":"The finished bathroom: tiles, toilet, lit mirror and a brass towel rail",
"Същата баня преди ремонта: голи стени, тръби и статив":"The same bathroom before the renovation: bare walls, pipes and a tripod",
"Баня с душ кабина, стъклени стени и шкаф с мивка":"A bathroom with a shower cabin, glass walls and a vanity unit",
"Майстори нанасят сива хидроизолация по стените":"Builders brushing grey waterproofing onto the walls",
"Майстори монтират шкаф с мивка и огледало":"Builders fitting a vanity unit and a mirror",
"Месингова дръжка на стъклената врата на душа и мраморни плочки":"A brass handle on the glass shower door and marble tiles",
"Майстор нарежда плочки на пода в празно помещение":"A builder laying floor tiles in an empty room",
"Готова баня с мраморни плочки, кръгло огледало и душ":"A finished bathroom with marble tiles, a round mirror and a shower",
"Карта: Кършияка, Пловдив":"Map: Karshiyaka, Plovdiv",
"Отвес: ремонт на бани в Пловдив за 18 дни":"Otves: bathroom renovation in Plovdiv in 18 days",
"Отвес":"Otves",
"Преди и след":"Before and after",
"Калкулатор":"Calculator",
"Графикът":"The schedule",
"Бригади":"Crews",
"Запиши оглед":"Book a visit",
"Ремонт на бани · Пловдив":"Bathroom renovation · Plovdiv",
"Голи":"Bare",
"стени.":"walls.",
"Плочка":"Tile",
"по плочка.":"by tile.",
"за 18 дни.":"in 18 days.",
"Огледът е безплатен. Офертата идва до 48 часа.":"The site visit is free. The quote comes within 48 hours.",
"Виж свободните дати":"See free dates",
"От голи стени":"From bare walls",
"до готова баня.":"to a finished bathroom.",
"Една и съща баня, 18 работни дни разлика. Плъзни чертата и виж и двете.":"The same bathroom, 18 working days apart. Slide the line and see both.",
"Ден 1":"Day 1",
"Ден 18":"Day 18",
"Плъзни, за да сравниш":"Slide to compare",
"Безплатен оглед":"Free site visit",
"Оферта до 48 часа":"A quote within 48 hours",
"5 години гаранция за течове":"5-year leak warranty",
"Услуги и цени":"Services and prices",
"ремонтът.":"costs.",
"Цените са с труда, без плочките и санитарията: тях избираш ти.":"Prices include labour, but not tiles and fixtures: you choose those.",
"Цялостен ремонт":"Full renovation",
"от 3 900 €":"from €3,900",
"Събаряме до тухла и правим всичко наново: ВиК, хидроизолация, плочки, санитария, осветление. Баня до 4 м² от 3 900 €, до 6 м² от 5 200 €. Около 18 работни дни.":"We strip it to the brick and redo everything: plumbing, waterproofing, tiles, fixtures, lighting. Bathrooms up to 4 m² from €3,900, up to 6 m² from €5,200. About 18 working days.",
"Душ вместо вана":"Shower instead of a bath",
"от 1 400 €":"from €1,400",
"Махаме ваната и правим душ на нивото на пода с отводнителен канал и стъкло. 5–6 работни дни.":"We take out the bath and build a floor-level shower with a drain channel and glass. 5–6 working days.",
"Отделна тоалетна":"Separate toilet",
"от 1 900 €":"from €1,900",
"Казанче за вграждане, плочки, мивка и осветление. 7–8 работни дни.":"Concealed cistern, tiles, basin and lighting. 7–8 working days.",
"Само плочки":"Tiling only",
"38 € / м²":"€38 / m²",
"Подготвяме основата и редим по план, одобрен от теб на хартия. Фугата е включена.":"We prepare the base and lay the tiles to a plan you’ve approved on paper. Grouting included.",
"Нова ВиК инсталация":"New plumbing",
"от 650 €":"from €650",
"Нови тръби за вода и канал от щранга до всяка точка, с тест под налягане.":"New water and waste pipes from the riser to every point, pressure tested.",
"Запиши безплатен оглед":"Book a free visit",
"Сметни ремонта,":"Work out the price",
"преди да ни звъннеш.":"before you call us.",
"Смята по цените отгоре. Точната сума идва до 48 часа след огледа.":"It uses the prices above. The exact sum comes within 48 hours of the visit.",
"Нещо допълнително?":"Anything extra?",
"Ориентировъчна цена":"Estimated price",
"от 4 550 €":"from €4,550",
"18 работни дни":"18 working days",
"Капаро, 30 %":"Deposit, 30%",
"За труд, без плочките и санитарията.":"For labour, without tiles and fixtures.",
"Запиши оглед с тази сметка":"Book a visit with this estimate",
"Включи JavaScript, за да сметнеш друга баня.":"Turn on JavaScript to price another bathroom.",
"18 дни,":"18 days,",
"ден по ден.":"day by day.",
"Графикът е в договора. Всеки петък пращаме снимки на свършеното.":"The schedule is in the contract. Every Friday we send photos of the work done.",
"Дни 1–2":"Days 1–2",
"Събаряне и ВиК":"Demolition and plumbing",
"Махаме старите плочки, вана и тоалетна. Слагаме нови тръби.":"We take out the old tiles, bath and toilet. We put in new pipes.",
"Дни 3–4":"Days 3–4",
"Хидроизолация":"Waterproofing",
"Два слоя, после 24 часа под вода.":"Two coats, then 24 hours under water.",
"Дни 5–11":"Days 5–11",
"Плочки":"Tiles",
"По план, одобрен от теб, фуга до фуга.":"To a plan you’ve approved, joint to joint.",
"Дни 12–16":"Days 12–16",
"Монтаж":"Fitting",
"Мивка, тоалетна, душ, огледало, лира.":"Basin, toilet, shower, mirror, towel rail.",
"Дни 17–18":"Days 17–18",
"Предаване":"Handover",
"Пускаме водата пред теб и подписваме гаранцията.":"We turn on the water in front of you and sign the warranty.",
"Какво е в цената":"What the price covers",
"Плочките се виждат. Останалото е наша грижа.":"You see the tiles. The rest is on us.",
"Купуваме и носим плочките и санитарията, която избереш. Касовите бележки са твои.":"We buy and bring the tiles and fixtures you choose. The receipts are yours.",
"Боклукът":"The rubble",
"Изнасяме и извозваме всичко. Стълбището остава чисто.":"We carry everything out and take it away. The stairwell stays clean.",
"Тест за течове":"Leak test",
"Хидроизолацията стои денонощие под вода, преди първата плочка.":"The waterproofing stands under water for a full day before the first tile.",
"5 години за течове, 2 години за плочки и монтаж. С договор.":"5 years for leaks, 2 years for tiles and fitting. In the contract.",
"Бригадите":"The crews",
"Една бригада от огледа":"One crew from the visit",
"до последната фуга.":"to the last joint.",
"Който идва на огледа, той прави и ремонта. Избери бригада и виж свободните ѝ дати.":"Whoever comes for the visit also does the work. Choose a crew and see its free dates.",
"Къде работим":"Where we work",
"Целия Пловдив.":"All of Plovdiv.",
"Тракия":"Trakiya",
"Смирненски":"Smirnenski",
"Христо Ботев":"Hristo Botev",
"Център":"Centre",
"Остромила":"Ostromila",
"Марково, +30 € път":"Markovo, +€30 travel",
"Офисът":"The office",
"Кършияка, Пловдив":"Karshiyaka, Plovdiv",
"Малко яснота,":"A few answers",
"преди да започнем.":"before we start.",
"Не намираш отговора? Питай на огледа, той е безплатен.":"Can’t find the answer? Ask at the visit, it’s free.",
"Колко време ще сме без баня?":"How long will we be without a bathroom?",
"Около 18 работни дни за цялостен ремонт. Тоалетната пускаме временно още на третия ден.":"About 18 working days for a full renovation. We get the toilet working temporarily by the third day.",
"Кой купува плочките?":"Who buys the tiles?",
"Ти избираш, ние купуваме и носим. Ако вече имаш плочки, ги слагаме.":"You choose, we buy and deliver. If you already have tiles, we’ll lay those.",
"Колко капаро взимате?":"How much deposit do you take?",
"30 % при подписване, 40 % след плочките и 30 % при предаване.":"30% on signing, 40% after the tiling and 30% on handover.",
"Какво става, ако се появи теч?":"What happens if there’s a leak?",
"Идваме до 48 часа и го оправяме без пари, ако е от нашата работа.":"We come within 48 hours and fix it for free if it’s from our work.",
"Работите ли в събота?":"Do you work on Saturdays?",
"Огледи правим и в събота сутрин. Ремонти само в делнични дни, заради съседите.":"We do visits on Saturday mornings too. Renovations only on weekdays, for the neighbours’ sake.",
"Може ли да живеем вкъщи по време на ремонта?":"Can we live at home during the work?",
"Да. Затваряме банята с найлон и всеки ден чистим след себе си.":"Yes. We seal the bathroom off with plastic sheeting and clean up after ourselves every day.",
"Никой ден не ти пасва?":"No day works for you?",
"Пиши ни за друг ден":"Write to us for another day",
"Покажи ни банята.":"Show us the bathroom.",
"Ще ти кажем цената.":"We’ll tell you the price.",
"Отвес · офис: Кършияка, Пловдив":"Otves · office: Karshiyaka, Plovdiv",
"Пн – Пт 9:00 – 18:00 · Сб 9:00 – 13:00":"Mon – Fri 9:00 – 18:00 · Sat 9:00 – 13:00",
"Сметни цената":"Get a price",
"Бригада":"Crew",
"Оглед и замерване":"Visit and measuring",
"Оглед за малък ремонт":"Visit for a small job",
"Пламен":"Plamen",
"цялостни ремонти":"full renovations",
"душ вместо вана и плочки":"shower instead of a bath, and tiles",
"Площ на банята":"Bathroom size",
"Плочки по пода и стените":"Tiles on the floor and walls",
"Подово отопление":"Underfloor heating",
"Ниша в душа с осветление":"A lit shower niche",
"Банята е в Марково":"The bathroom is in Markovo",
"Път до Марково":"Travel to Markovo",
"{}. Сметка от сайта: от {}":"{}. Estimate from the site: from {}",
"{}, от {}":"{}, from {}",
"{} работни дни":"{} working days",
"от {}":"from {}",
"Ориентировъчна цена: от {}, {}.":"Estimated price: from {}, {}.",
"Пламен и още двама. Цялостни бани и тоалетни, от събарянето до огледалото.":"Plamen and two others. Full bathrooms and toilets, from demolition to the mirror.",
"Иво и един помощник. Душ на мястото на ваната, плочки и смяна на тръби.":"Ivo and one helper. A shower in place of the bath, tiles and new pipes.",
"{}, бригадир":"{}, crew leader",
"Бригада {}":"{}’s crew",
"Свободни дати на {}":"Free dates with {}",
"Ремонт на баня в Пловдив за 18 дни, от 3 900 € | Отвес":"Bathroom renovation in Plovdiv in 18 days, from €3,900 | Otves",
"януари":"January",
"февруари":"February",
"март":"March",
"април":"April",
"май":"May",
"юни":"Jun",
"юли":"Jul",
"август":"August",
"септември":"September",
"октомври":"October",
"ноември":"November",
"декември":"December",
"яну":"Jan",
"фев":"Feb",
"мар":"Mar",
"апр":"Apr",
"авг":"Aug",
"сеп":"Sep",
"окт":"Oct",
"ное":"Nov",
"дек":"Dec",
"пн":"Mon",
"вт":"Tue",
"ср":"Wed",
"чт":"Thu",
"пт":"Fri",
"сб":"Sat",
"нд":"Sun",
"пон":"Mon",
"вто":"Tue",
"сря":"Wed",
"чет":"Thu",
"пет":"Fri",
"съб":"Sat",
"нед":"Sun",
"{} януари":"{} January",
"{} февруари":"{} February",
"{} март":"{} March",
"{} април":"{} April",
"{} май":"{} May",
"{} юни":"{} June",
"{} юли":"{} July",
"{} август":"{} August",
"{} септември":"{} September",
"{} октомври":"{} October",
"{} ноември":"{} November",
"{} декември":"{} December",
"изчерпан":"sold out",
"{} часа и {} мин":"{} hours and {} min",
"1 час и {} мин":"1 hour and {} min",
"Махни {}":"Remove {}",
"няма часове":"no free times",
"Гръб, врат и рамене, {} мин":"Back, neck and shoulders, {} min",
"Демо":"Demo",
"Час при":"Book with",
"при":"with",
". Сметка от сайта: от":". Estimate from the site: from",
"работни дни":"working days",
", бригадир":", crew leader",
"Свободни дати на":"Free dates with",
"Махни":"Remove"
};
const html = document.documentElement, q = new URLSearchParams(location.search), want = q.get('lang');
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const write = (v) => { try { localStorage.setItem(KEY, v); return true; } catch { return false; } };
if (want === 'en' || want === 'bg') write(want);
const lang = (want === 'en' || want === 'bg' ? want : read()) === 'en' ? 'en' : 'bg', en = lang === 'en';

function go() {
  const next = en ? 'bg' : 'en', u = new URL(location.href);
  if (write(next)) u.searchParams.delete('lang'); else u.searchParams.set('lang', next);
  if (u.href === location.href || (u.hash && u.pathname + u.search === location.pathname + location.search)) location.reload();
  else location.replace(u.href);
}
// върнат от паметта на браузъра изглед може да е на стария език
addEventListener('pageshow', (e) => { if (e.persisted && read() && read() !== lang) location.reload(); });

/* превод */
const CYR = /[А-Яа-яЁё]/, flat = (s) => s.replace(/[\s\u00a0\u202f]+/g, ' ').trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let pats = null;
const memo = new Map();
const low = new Map(Object.keys(D).map((k) => [k.toLowerCase(), D[k]]));
const euro = (s) => s.replace(/(\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+(?:,\d{3}(?!\d))?)(?:[.,](\d{1,2}))?[ \u00a0\u202f]*€/g, (_, a, b) => '€' + a.replace(/[ \u00a0\u202f]/g, ',') + (b ? '.' + b : '')).replace(/(\d),(\d{1,2})(?!\d)/g, '$1.$2');
function look(s, deep) {
  if (Object.hasOwn(D, s)) return D[s];
  if (!CYR.test(s)) return euro(s);
  const l = low.get(s.toLowerCase());
  if (l) return s === s.toLowerCase() && !/^(January|February|March|April|May|June|July|August|September|October|November|December|(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|BIAB|French)\b/.test(l) && !/^[A-Z][A-Z]/.test(l) ? l[0].toLowerCase() + l.slice(1) : l[0].toUpperCase() + l.slice(1);
  pats ||= Object.keys(D).filter((k) => k.includes('{}')).sort((a, b) => b.length - a.length)
    .map((k) => [new RegExp('^' + k.split('{}').map(esc).join('(.*?)') + '$'), D[k]]);
  if (deep < 4) for (const [re, out] of pats) {
    const m = s.match(re); if (!m) continue;
    const got = m.slice(1).map((c) => (c.trim() ? c.replace(c.trim(), () => look(c.trim(), deep + 1) ?? c.trim()) : c));
    if (got.some((g) => CYR.test(g))) continue;
    let i = 0; return euro(out.replace(/\{\}/g, () => got[i++]));
  }
  // съставен текст: превежда частите между запетаи, точки и тирета
  for (const sep of [/(\. )/, /( · )/, /(: )/, /(, )/, /( [–+×/] )/, /( \()/]) {
    const p = s.split(sep); if (p.length < 3) continue;
    const got = p.map((x, i) => (i % 2 || !x ? x : look(x, deep + 1)));
    if (!got.includes(null)) return got.join('');
  }
  let m = s.match(/^(.*?)([.,:;!?)…]+)$/); if (m && m[1]) { const g = look(m[1], deep + 1); if (g !== null) return g + m[2]; }
  m = s.match(/^([\d.,:–+×%#№ €-]+)(\D.*)$/); if (m && m[2] !== s) { const g = look(m[2].trim(), deep + 1); if (g !== null) return euro(m[1]).trimEnd() + ' ' + g; }
  return null;
}
function tr(s) {
  if (!s || (!CYR.test(s) && !/€|\d,\d{1,2}(?!\d)/.test(s))) return s;
  if (memo.has(s)) return memo.get(s);
  const k = flat(s), r = look(k, 0), lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0];
  const out = r === null ? s : (lead && ' ') + r + (tail && ' ');
  if (memo.size > 4000) memo.clear();
  memo.set(s, out); return out;
}
const ATTR = ['alt', 'aria-label', 'placeholder', 'title', 'aria-valuetext', 'aria-roledescription', 'content', 'label', 'data-label', 'data-n'];
const SKIP = /^(SCRIPT|STYLE|NOSCRIPT)$/;
const wait = new Set();
const unfinished = (n) => { if (document.readyState !== 'loading') return false; for (let x = n; x && x !== html; x = x.parentNode) if (x.nextSibling) return false; return true; };
// останалият български текст (логото) пази българската форма на буквите
function keep(p, v) { if (CYR.test(v) && !p.closest('[lang=bg]')) { p.setAttribute('lang', 'bg'); p.dataset.bgText = 1; } }
function text(n) {
  const p = n.parentNode; if (!p || SKIP.test(p.nodeName) || p.className === 'lang-sw') return;
  if (unfinished(n)) return void wait.add(n);   // текстът още се чете от файла
  const v = n.data, at = AT.find(([s, w]) => w === flat(v) && p.matches(s)), t = at ? at[2] : tr(v); if (t === v) return keep(p, v);
  if (flat(v).toLowerCase() === NAME && p.closest('.logo,.brand,.home,.lg,.tab,.foot-logo,.wordmark')) return keep(p, v);   // логото остава същото
  if (p.nodeName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', flat(v));
  if (p.dataset?.bgText) { delete p.dataset.bgText; p.removeAttribute('lang'); }
  n.data = t;
}
function attrs(e) { for (const a of ATTR) { const v = e.getAttribute?.(a); if (v) { const t = tr(v); if (t !== v) e.setAttribute(a, t); } } }
function walk(n) {
  if (n.nodeType === 3) return text(n);
  if (n.nodeType !== 1 && n.nodeType !== 11) return;
  if (SKIP.test(n.nodeName)) return n.nodeType === 1 && attrs(n);
  attrs(n); if (n.nodeName === 'TEMPLATE') walk(n.content);
  for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
}
if (en) {
  html.lang = 'en';
  const box = HTMLTextAreaElement.prototype, val = Object.getOwnPropertyDescriptor(box, 'value');
  Object.defineProperty(box, 'value', { ...val, set(v) { val.set.call(this, tr(String(v))); } });
  const swap = (l) => (l === undefined || /^bg/i.test(String(l)) ? 'en-GB' : l);
  for (const [C, names] of [[Date, ['toLocaleString', 'toLocaleDateString', 'toLocaleTimeString']], [Number, ['toLocaleString']]])
    for (const k of names) { const f = C.prototype[k]; C.prototype[k] = function (l, o) { return f.call(this, swap(l), o); }; }
  for (const k of ['DateTimeFormat', 'NumberFormat', 'PluralRules']) Intl[k] = new Proxy(Intl[k], { construct: (T, [l, o]) => new T(swap(l), o), apply: (T, _, [l, o]) => T(swap(l), o) });
  // изтеглените файлове (календар, таблица) също са на английски
  const B = window.Blob, cell = (s) => s.split(';').map((c) => tr(c)).join(';');
  const file = (s) => s.replace(/\r?\n[ \t]/g, '').split(/(\r?\n)/).map((l) => { if (!CYR.test(l)) return l; const w = tr(l); if (w !== l) return w; const m = l.match(/^([A-Z-]+(?:;[^:]*)?:)(.*)$/); return m ? m[1] + tr(m[2].replace(/\\([,;])/g, '$1')).replace(/([,;])/g, '\\$1') : cell(l); }).map((l) => (/^[A-Z-]+[:;]/.test(l) ? l.replace(/(.{70})(?=.)/g, '$1\r\n ') : l)).join('');
  window.Blob = new Proxy(B, { construct: (T, [parts, o]) => new T(/calendar|csv/.test(o?.type || '') ? parts.map((x) => (typeof x === 'string' ? file(x) : x)) : parts, o) });
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'characterData') text(m.target);
      else if (m.type === 'attributes') { const v = m.target.getAttribute(m.attributeName); if (v) { const t = tr(v); if (t !== v) m.target.setAttribute(m.attributeName, t); } }
      else for (const n of m.addedNodes) walk(n);
    }
    if (wait.size) { const w = [...wait]; wait.clear(); w.forEach(text); }
  }).observe(document, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
  document.addEventListener('DOMContentLoaded', () => { wait.clear(); walk(html); });
}

/* бутонът в горната лента */
const css = document.createElement('style');
css.textContent = `:root button.lang-sw.lang-sw{all:unset;box-sizing:border-box;position:relative;flex:none;display:inline-grid;place-items:center;min-width:44px;min-height:44px;padding:0 4px;color:inherit;font:inherit;font-size:14px;font-weight:600;line-height:1;letter-spacing:.02em;text-transform:none;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
button.lang-sw.lang-sw::before{content:"";position:absolute;inset:5px 1px;border:1px solid currentColor;border-radius:99px;opacity:.38;transition:opacity .2s}
button.lang-sw.lang-sw:active{transform:scale(.96)}
button.lang-sw.lang-sw:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:99px}
@media (hover:hover) and (pointer:fine){button.lang-sw.lang-sw:hover::before{opacity:1}}
@media (max-width:374px){:root button.lang-sw.lang-sw{min-width:36px;padding:0}button.lang-sw.lang-sw::before{inset:6px 0}button.lang-sw.lang-sw::after{content:"";position:absolute;inset:0 -4px}}
`;
document.head.append(css);
function put() {
  for (const [sel, where] of ANCHORS) for (const a of document.querySelectorAll(sel)) {
    if (a.closest('header,nav')?.querySelector('.lang-sw') || (where === 'prepend' || where === 'append' ? a : a.parentNode).querySelector(':scope > .lang-sw')) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lang-sw'; b.textContent = en ? 'БГ' : 'EN'; b.lang = en ? 'bg' : 'en';
    b.setAttribute('aria-label', en ? 'Български' : 'English'); b.onclick = go;
    a[where](b);
  }
}
new MutationObserver(put).observe(document, { subtree: true, childList: true });
document.addEventListener('DOMContentLoaded', put);
})();
