/* EK Lokaler – prototype.
   Det meste klares i HTML/CSS (:has, :target, <details>, <dialog>).
   JS bruges kun til: tekst i filterknapper/tællere, at fylde booking-dialogen,
   datoberegning for gentagelse, deling af link og demo-tilstande. */

const $  = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const DAY   = ['søn.', 'man.', 'tir.', 'ons.', 'tor.', 'fre.', 'lør.'];
const DAYS  = ['søndage', 'mandage', 'tirsdage', 'onsdage', 'torsdage', 'fredage', 'lørdage'];
const DAYN  = ['sondag', 'mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lordag'];
const MON   = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
const cap   = s => s[0].toUpperCase() + s.slice(1);
const fmt   = d => `${cap(DAY[d.getDay()])} ${d.getDate()}. ${MON[d.getMonth()]}`;

/* ---------- Filtre ---------- */
function state() {
  const f = $('#filters');
  const date = new Date(f.dag.value + 'T12:00');
  const [from, to] = f.tid.value.split('-').map(Number);
  return { date, from, to, people: f.personer.value, time: `${from}–${to}` };
}

function syncFilters() {
  const s = state();
  const [dateBtn, peopleBtn, typeBtn] = $$('[data-single] [data-value]');
  dateBtn.textContent   = `${fmt(s.date)} · ${s.time}`;
  peopleBtn.textContent = `${s.people} personer`;
  typeBtn.textContent   = $('#filters').type.value;
  $$('.filter--multi').forEach(d => d.querySelector('[data-count]').textContent = $$('input:checked', d).length);
}
$('#filters').addEventListener('change', e => {
  syncFilters();
  if (e.target.type === 'radio') e.target.closest('details').open = false;
});
$('[data-clear]').addEventListener('click', () => {
  $$('.filter--multi input').forEach(i => (i.checked = false));
  syncFilters();
});
$('[data-calm]').addEventListener('click', e => {
  const f = $('#filters');
  f.dag.value = '2026-12-08';
  f.tid.value = '8-10';
  e.target.closest('details').open = false;
  syncFilters();
  toast('Tidspunkt ændret til tir. 8. dec · 8–10');
});
// Luk åbne dropdowns ved klik udenfor
document.addEventListener('click', e => {
  $$('#filters details[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; });
});

/* ---------- Booking-dialog (D2) ---------- */
const dlg = $('#book-dialog');
const room = () => $('input[name="room"]:checked');
const set = (key, val, root = document) => $$(`[data-f="${key}"]`, root).forEach(el => (el.textContent = val));

function recurrence() {
  const { date } = state();
  const rep = $('#book-form').rep.value;
  if (rep === 'once') return { text: `Kun ${DAY[date.getDay()]} ${date.getDate()}. ${MON[date.getMonth()]}.`, short: 'Én gang', n: 1 };
  const step = rep === 'weekly' ? 7 : 14, n = rep === 'weekly' ? 12 : 6;
  const end = new Date(date); end.setDate(end.getDate() + step * (n - 1));
  return {
    text: `${n} ${DAYS[date.getDay()]} frem til ${end.getDate()}. ${MON[end.getMonth()]}.`,
    short: rep === 'weekly' ? `Hver uge · ${n} gange` : `Hver 14. dag · ${n} gange`, n
  };
}

function fillDialog() {
  const r = room().dataset, s = state();
  set('name', r.name);
  set('sub', `${fmt(s.date)} · ${s.time} · ${s.people} personer · ${r.place}`);
  set('link', `lokaler.ek.dk/b/${r.code}-${DAYN[s.date.getDay()]}`);
  set('checkin', `${String(s.from).padStart(2, '0')}:15`);
  set('eco', r.eco);
  $('[data-f="eco-li"]').className = r.ecoType === 'warn' ? 'warn' : 'eco';
  const rc = recurrence();
  set('rep', rc.text);
  set('rep2', rc.short);
  set('when', `${fmt(s.date)} · ${s.time} · ${r.place}`);
}

$$('[data-book]').forEach(b => b.addEventListener('click', () => {
  dlg.classList.remove('is-done');
  $('#book-form').rep.value = 'weekly';
  fillDialog();
  dlg.showModal();
}));
$('#book-form').addEventListener('change', fillDialog);

$('[data-share]').addEventListener('click', async e => {
  const url = 'https://' + $('[data-f="link"]').textContent;
  const label = e.currentTarget.querySelector('span');
  try {
    if (navigator.share) await navigator.share({ title: $('#book-title').textContent, url });
    else await navigator.clipboard.writeText(url);
    label.textContent = 'Kopieret';
  } catch { label.textContent = 'Kopieret'; }
  setTimeout(() => (label.textContent = 'Del link'), 1800);
});

$('[data-confirm]').addEventListener('click', () => {
  const r = room().dataset, s = state(), rc = recurrence();
  const card = $('#booking-tpl').content.firstElementChild.cloneNode(true);
  $('[data-t="name"]', card).textContent = r.name;
  $('[data-t="meta"]', card).textContent = `${fmt(s.date)} · ${s.time} · ${s.people} personer · ${r.place}`;
  $('[data-t="checkin"]', card).textContent = `Tjek ind senest ${String(s.from).padStart(2, '0')}:15`;
  $('[data-t="rep"]', card).textContent = rc.short;
  $('#bookings').prepend(card);
  dlg.classList.add('is-done');
  $('.step-done [data-close]').focus();
});

/* ---------- Generelle dialoger ---------- */
$$('[data-open]').forEach(b => b.addEventListener('click', () => {
  if (room()) set('name', room().dataset.name, $('#report-dialog'));
  if (b.dataset.open === 'voice-dialog') startVoice();
  document.getElementById(b.dataset.open).showModal();
}));
$$('dialog').forEach(d => {
  d.addEventListener('click', e => {  // klik på baggrunden (uden for boksen) lukker
    const r = d.getBoundingClientRect();
    if (e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) d.close();
  });
  $$('[data-close]', d).forEach(b => b.addEventListener('click', () => d.close()));
});
$('#report-dialog').addEventListener('close', e => {
  if (e.target.returnValue === 'send') { $('#report-form').reset(); toast('Tak! Facility har modtaget din besked.'); }
  e.target.returnValue = '';
});

/* ---------- Book med stemmen (demo) ---------- */
let voiceTimer;
function startVoice() {
  const t = $('#transcript');
  const words = 'Book et lokale mandag klokken 10 til 12 til 18 personer med projektor og niveaufri adgang'.split(' ');
  let i = 0;
  t.textContent = ''; t.classList.remove('is-final');
  clearInterval(voiceTimer);
  voiceTimer = setInterval(() => {
    t.textContent = words.slice(0, ++i).join(' ');
    if (i >= words.length) { clearInterval(voiceTimer); t.classList.add('is-final'); }
  }, 180);
}
$('[data-voice-use]').addEventListener('click', () => {
  const f = $('#filters');
  f.dag.value = '2026-12-07'; f.tid.value = '10-12'; f.personer.value = '18';
  ['f-projektor', 'f-niveaufri'].forEach(id => (document.getElementById(id).checked = true));
  syncFilters();
  $('#voice-dialog').close();
  location.hash = '#find';
  toast('Filtre sat ud fra det, du sagde');
});

/* ---------- Mine bookinger ---------- */
$('#bookings').addEventListener('click', e => {
  const b = e.target.closest('[data-cancel]');
  if (!b) return;
  b.closest('.booking').classList.add('is-cancelled');
  b.disabled = true; b.textContent = 'Annulleret';
  toast('Bookingen er annulleret, og lokalet er frigivet.');
});
function syncNav() {
  const mine = location.hash === '#mine';
  $$('.mainnav a').forEach(a => a.toggleAttribute('aria-current', (a.hash === '#mine') === mine));
  $$('.mainnav a[aria-current]').forEach(a => a.setAttribute('aria-current', 'page'));
}
addEventListener('hashchange', syncNav);

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg) {
  const el = $('#toast');
  $('span', el).textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2600);
}

syncFilters();
syncNav();
