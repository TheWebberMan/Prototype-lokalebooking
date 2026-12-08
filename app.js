/* EK Lokaler – søgning og booking med lokale demodata. */

const $  = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const DAY   = ['søn.', 'man.', 'tir.', 'ons.', 'tor.', 'fre.', 'lør.'];
const DAYS  = ['søndage', 'mandage', 'tirsdage', 'onsdage', 'torsdage', 'fredage', 'lørdage'];
const DAYN  = ['sondag', 'mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lordag'];
const MON   = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
const cap   = s => s[0].toUpperCase() + s.slice(1);
const fmt   = d => `${cap(DAY[d.getDay()])} ${d.getDate()}. ${MON[d.getMonth()]} ${d.getFullYear()}`;

/* ---------- Filtre ---------- */
const filters = $('#filters');
const schedule = $('#schedule');
const calendar = $('#calendar');
const dateMenu = calendar.closest('details');
const { dag, start, slut, personer } = filters.elements;
const selectedDate = () => new Date(dag.value + 'T12:00');
const monthFormat = new Intl.DateTimeFormat('da-DK', { month: 'long', year: 'numeric' });
let calendarMonth;
const minutes = input => {
  if (!input.value || input.validity.patternMismatch) return NaN;
  const [hours, mins] = input.value.split(':').map(Number);
  return hours * 60 + mins;
};
const clock = value => {
  const minuteOfDay = (value + 1440) % 1440;
  return [Math.floor(minuteOfDay / 60), minuteOfDay % 60].map(n => String(n).padStart(2, '0')).join(':');
};

function state() {
  const date = selectedDate();
  const overnight = minutes(slut) < minutes(start);
  const time = `${start.value}–${slut.value}${overnight ? ' (næste dag)' : ''}`;
  const people = `${personer.value} ${personer.valueAsNumber === 1 ? 'person' : 'personer'}`;
  return { date, time, people, checkin: clock(minutes(start) + 15) };
}

function syncFilters() {
  const sameTime = minutes(start) === minutes(slut);
  slut.setCustomValidity(sameTime ? 'Sluttid skal være forskellig fra starttid.' : '');
  const note = $('#schedule-note');
  note.textContent = [start, slut].some(input => input.validity.patternMismatch)
    ? 'Skriv tiden som TT:MM, fx 14:30.'
    : sameTime ? slut.validationMessage
    : minutes(slut) < minutes(start) ? 'Sluttid er næste dag.' : '';
  note.hidden = !note.textContent;
  const s = state();
  const [peopleBtn, typeBtn] = $$('[data-single] [data-value]');
  // Filterknapperne har fast bredde: dato uden årstal og "+1" for næste dag.
  $('#date-value').textContent = `${cap(DAY[s.date.getDay()])} ${s.date.getDate()}. ${MON[s.date.getMonth()]}`;
  $('#date-value').title = fmt(s.date);
  const overnight = minutes(slut) < minutes(start);
  $('#time-value').textContent = start.validity.valid && slut.validity.valid
    ? `${start.value}–${slut.value}${overnight ? ' +1' : ''}` : 'Vælg tid';
  $('#time-value').title = overnight ? `${s.time}` : '';
  peopleBtn.textContent = personer.validity.valid ? s.people : 'Antal personer';
  typeBtn.textContent = filters.elements.type.value || 'Alle lokaletyper';
  $$('.filter--multi').forEach(d => d.querySelector('[data-count]').textContent = $$('input:checked', d).length);
  renderRooms();
}
function renderCalendar() {
  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();
  const firstColumn = (calendarMonth.getDay() + 6) % 7 + 1;
  const days = new Date(year, month + 1, 0).getDate();
  const grid = $('.calendar__days', calendar);
  $('#calendar-month').textContent = monthFormat.format(calendarMonth);
  grid.replaceChildren();
  for (let day = 1; day <= days; day++) {
    const button = document.createElement('button');
    const date = new Date(year, month, day, 12);
    button.type = 'button';
    button.textContent = day;
    button.dataset.date = `${String(year).padStart(4, '0')}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    button.setAttribute('aria-label', fmt(date));
    button.setAttribute('aria-pressed', button.dataset.date === dag.value);
    if (day === 1) button.style.gridColumnStart = firstColumn;
    grid.append(button);
  }
}
dateMenu.addEventListener('toggle', () => {
  if (!dateMenu.open) return;
  calendarMonth = selectedDate();
  calendarMonth.setDate(1);
  renderCalendar();
});
calendar.addEventListener('click', e => {
  const button = e.target.closest('button');
  if (!button) return;
  if (button.dataset.month) {
    calendarMonth.setMonth(calendarMonth.getMonth() + Number(button.dataset.month));
    renderCalendar();
    return;
  }
  dag.value = button.dataset.date;
  syncFilters();
  dateMenu.open = false;
  $('summary', dateMenu).focus();
});
filters.addEventListener('change', e => {
  if (e.target === start && start.validity.valid) slut.value = clock(minutes(start) + 60);
  syncFilters();
  if (e.target.type === 'radio') e.target.closest('details').open = false;
});
personer.addEventListener('input', syncFilters);
schedule.addEventListener('click', e => {
  const button = e.target.closest('[data-hour]');
  if (!button) return;
  const input = $('input', button.closest('.time-controls'));
  const current = minutes(input) || 0;
  input.value = clock(current + Number(button.dataset.hour) * 60);
  input.dispatchEvent(new Event('change', { bubbles: true }));
});
$('[data-clear]').addEventListener('click', () => {
  $$('.filter--multi input').forEach(i => (i.checked = false));
  syncFilters();
});
$('[data-calm]').addEventListener('click', e => {
  dag.value = '2026-12-08';
  start.value = '08:00';
  slut.value = '10:00';
  e.target.closest('details').open = false;
  syncFilters();
  toast('Tidspunkt ændret til tir. 8. dec · 8–10');
});
// Luk åbne dropdowns ved klik udenfor
document.addEventListener('click', e => {
  $$('#filters details[open], .calm[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; });
});

/* ---------- Lokaler og ledighed ---------- */
const roomList = $('.rooms');
const detail = $('.detail');
const dayLength = 86400000;
const minuteLength = 60000;
const accessFilters = {
  niveaufri: ['level', 'entrance'],
  doere: ['door-width-90', 'door-width-100'],
  elevator: ['lift'],
  automatiske: ['auto-door'],
  doeraabner: ['door-opener'],
  handicaptoilet: ['accessible-wc'],
  stillezone: ['quiet-zone'],
  bevaegelse: ['motion'],
  haeve: ['adjustable-table']
};
const bookings = new Map([
  ['demo', { code: 'b003', slots: [[Date.UTC(2026, 11, 10, 13), Date.UTC(2026, 11, 10, 15)]] }]
]);
let nextBookingId = 1;
let selectedRoom;
let matches = [];

// Behandl dato og klokkeslæt som lokal kalendertid, også ved sommertidsskift.
function bookingSlot(date) {
  const midnight = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const from = minutes(start), to = minutes(slut);
  return [midnight + from * minuteLength, midnight + to * minuteLength + (to < from ? dayLength : 0)];
}

const overlaps = ([from, to], [otherFrom, otherTo]) => from < otherTo && otherFrom < to;

function isAvailable(room, slot) {
  const midnight = Math.floor(slot[0] / dayLength) * dayLength;
  for (let day = midnight; day < slot[1]; day += dayLength) {
    const weekday = new Date(day).getUTCDay();
    if (room.busy.some(block => block.day === weekday && overlaps(slot, [
      day + block.from * 60 * minuteLength,
      day + (block.from + block.duration) * 60 * minuteLength
    ]))) return false;
  }
  return ![...bookings.values()].some(booking =>
    booking.code === room.code && booking.slots.some(reserved => overlaps(slot, reserved)));
}

function matchingRooms(slot, capacity, type, criteria) {
  return roomCatalog.filter(room =>
    room.capacity >= capacity &&
    (!type || room.type === type) &&
    criteria.every(key => accessFilters[key]
      ? accessFilters[key].some(feature => room.access.includes(feature))
      : room.equipment.includes(key)) &&
    isAvailable(room, slot)
  ).sort((a, b) => a.capacity - b.capacity ||
    b.sustainability.length - a.sustainability.length || a.name.localeCompare(b.name, 'da'));
}

const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
// Den valgte dato og tid fra filtrene, vist på lokalekort og detaljepanel.
const slotText = () => {
  const { date, time } = state();
  return `Ledig ${DAY[date.getDay()]} ${date.getDate()}. ${MON[date.getMonth()]} · ${time}`;
};
const featureLabels = keys => keys.map(key => roomFeatures[key][0]);

// Markupinterpolation her bruger kun faste værdier fra rooms.js.
function tagRows(room, compact) {
  const rows = [
    { label: 'Tilgængelighed', rowIcon: 'a11y', variant: 'a11y', features: room.access },
    { label: 'Bæredygtighed', rowIcon: 'leaf', variant: 'eco', features: room.sustainability }
  ];
  return rows.map(({ label, rowIcon, variant, features }) => {
    const tags = features.map(key => {
      const [text, featureIcon] = roomFeatures[key];
      const title = compact ? ` title="${text}"` : '';
      const textClass = compact ? ' class="sr-only"' : '';
      return `<span class="tag tag--${variant}" role="listitem"${title}>${icon(featureIcon)}<span${textClass}>${text}</span></span>`;
    }).join('');
    return `<span class="room-tags__row">${icon(rowIcon)}
      <span class="room-tags__list" role="list" aria-label="${label}" tabindex="0">${tags}</span>
    </span>`;
  }).join('');
}

function renderDetail(room) {
  detail.hidden = !room;
  if (!room) return;
  const floorPlan = $('.floor-plan', detail);
  floorPlan.hidden = room.code !== 'a223';
  if (floorPlan.hidden) floorPlan.open = false;
  // Lazy: plantegningen sættes først ind i siden, når den åbnes første gang
  floorPlan.ontoggle ??= () => {
    const tpl = $('#floor-plan-tpl', floorPlan);
    if (floorPlan.open && tpl) tpl.replaceWith(tpl.content.cloneNode(true));
  };
  $('#room-detail-title').textContent = room.name;
  $('.detail__meta', detail).textContent = `${room.place} · ${room.capacity} pladser`;
  $('.detail__time', detail).innerHTML = `${icon('clock')}<span>${slotText()}</span>`;
  $('.room-tags', detail).innerHTML = tagRows(room, false);
  const fallback = [room.equipment.map(key => equipmentLabels[key]), featureLabels(room.access), featureLabels(room.sustainability)];
  $('.facts', detail).innerHTML = ['Udstyr', 'Tilgængelighed', 'Bæredygtighed'].map((label, index) => {
    const facts = room.facts?.[index]?.length ? room.facts[index] : fallback[index];
    return `<div><dt>${label}</dt><dd>${facts.map(text => `<span>${text}</span>`).join('')}</dd></div>`;
  }).join('');
}

function renderRooms() {
  const valid = [start, slut, personer].every(input => input.validity.valid);
  const criteria = $$('.filter--multi input:checked').map(input => input.id.slice(2));
  matches = valid
    ? matchingRooms(bookingSlot(selectedDate()), personer.valueAsNumber, isStudent ? STUDENT_ROOM_TYPE : filters.elements.type.value, criteria)
    : [];
  selectedRoom = matches.includes(selectedRoom) ? selectedRoom : matches[0];
  const slot = valid ? slotText() : '';
  roomList.innerHTML = matches.map((room, index) => `
    <label class="room">
      <input type="radio" name="room" value="${room.code}" ${room === selectedRoom ? 'checked' : ''}>
      <span class="room__heading">
        <span class="room__name">${room.name}</span>
        ${index === 0 ? `<span class="badge">${icon('check')}Bedste match</span>` : ''}
      </span>
      <span class="room__meta">${room.place} · ${room.capacity} pladser</span>
      <span class="room__time">${icon('clock')}${slot}</span>
      <span class="room-tags">${tagRows(room, true)}</span>
    </label>`).join('');
  roomList.hidden = !matches.length;
  roomList.scrollTop = 0;
  const feedback = $('.rooms-feedback');
  feedback.hidden = !!matches.length;
  feedback.textContent = valid
    ? 'Ingen ledige lokaler matcher. Prøv et andet tidspunkt eller færre krav.'
    : 'Indtast et gyldigt tidsrum og antal personer for at søge.';
  $('.results-count').textContent = `${matches.length} ${matches.length === 1 ? 'ledigt lokale' : 'ledige lokaler'} fundet`;
  renderDetail(selectedRoom);
}

roomList.addEventListener('change', e => {
  if (e.target.name !== 'room') return;
  selectedRoom = matches.find(room => room.code === e.target.value);
  renderDetail(selectedRoom);
  // Når detaljepanelet ligger under listen (mobil/tablet), scroll ned til det
  if (matchMedia('(max-width: 1100px)').matches) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Næste frame, så browserens eget fokus-scroll i listen ikke afbryder det
    requestAnimationFrame(() => detail.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }));
  }
});

/* ---------- Booking-dialog (D2) ---------- */
const dlg = $('#book-dialog');
const set = (key, val, root = document) => $$(`[data-f="${key}"]`, root).forEach(el => (el.textContent = val));

function recurrence() {
  const { date } = state();
  const rep = $('#book-form').rep.value;
  if (rep === 'once') return { text: `Kun ${fmt(date)}.`, short: 'Én gang', dates: [date] };
  const step = rep === 'weekly' ? 7 : 14, n = rep === 'weekly' ? 12 : 6;
  const dates = Array.from({ length: n }, (_, index) => {
    const occurrence = new Date(date);
    occurrence.setDate(date.getDate() + step * index);
    return occurrence;
  });
  return {
    text: `${n} ${DAYS[date.getDay()]} frem til ${fmt(dates.at(-1))}.`,
    short: rep === 'weekly' ? `Hver uge · ${n} gange` : `Hver 14. dag · ${n} gange`, dates
  };
}

function fillDialog() {
  const r = selectedRoom, s = state();
  set('name', r.name);
  set('sub', `${fmt(s.date)} · ${s.time} · ${s.people} · ${r.place}`);
  set('link', `lokaler.ek.dk/b/${r.code}-${DAYN[s.date.getDay()]}`);
  set('checkin', s.checkin);
  set('eco', featureLabels(r.sustainability).join(' · '));
  const rc = recurrence();
  set('rep', rc.text);
  set('rep2', rc.short);
  set('when', `${fmt(s.date)} · ${s.time} · ${r.place}`);
  const conflict = rc.dates.find(date => !isAvailable(r, bookingSlot(date)));
  const message = $('[data-f="conflict"]');
  message.hidden = !conflict;
  message.textContent = conflict ? `Lokalet er optaget ${fmt(conflict)}. Vælg en anden gentagelse eller tid.` : '';
  $('[data-confirm]').disabled = !!conflict;
}

$$('[data-book]').forEach(b => b.addEventListener('click', e => {
  const invalid = [start, slut, personer].find(input => !input.validity.valid);
  if (invalid) {
    e.stopPropagation();
    invalid.closest('details').open = true;
    invalid.reportValidity();
    return;
  }
  dlg.classList.remove('is-done');
  // Tjek ind/ud-påmindelse i kvitteringen gælder kun grupperum
  $('[data-group-alert]').hidden = selectedRoom?.type !== 'Grupperum';
  // Starter altid på "Én gang" (intet forvalgt interval); elever kan kun vælge det
  $('#book-form').rep.value = 'once';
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
  const r = selectedRoom, s = state(), rc = recurrence();
  const slots = rc.dates.map(bookingSlot);
  if (!slots.every(slot => isAvailable(r, slot))) {
    fillDialog();
    return;
  }
  const id = String(nextBookingId++);
  bookings.set(id, { code: r.code, slots });
  const card = $('#booking-tpl').content.firstElementChild.cloneNode(true);
  card.dataset.bookingId = id;
  $('[data-t="name"]', card).textContent = r.name;
  $('[data-t="meta"]', card).textContent = `${fmt(s.date)} · ${s.time} · ${s.people} · ${r.place}`;
  $('[data-t="checkin"]', card).textContent = `Tjek ind senest ${s.checkin}`;
  $('[data-t="rep"]', card).textContent = rc.short;
  $('#bookings').prepend(card);
  dlg.classList.add('is-done');
  $('.step-done__close').focus();
  renderRooms();
});

/* ---------- Generelle dialoger ---------- */
// "Rapportér et problem" – både i detaljepanelet og på hver booking under Mine bookinger
document.addEventListener('click', e => {
  const button = e.target.closest('[data-report]');
  if (!button) return;
  const booking = button.closest('.booking');
  const name = booking ? $('h3', booking).textContent : selectedRoom?.name;
  if (name) set('name', name, $('#report-dialog'));
  $('#report-dialog').showModal();
});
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

/* ---------- Mine bookinger ---------- */
$('#bookings').addEventListener('click', e => {
  const b = e.target.closest('[data-cancel]');
  if (!b) return;
  const card = b.closest('.booking');
  card.classList.add('is-cancelled');
  bookings.delete(card.dataset.bookingId);
  renderRooms();
  b.disabled = true; b.textContent = 'Annulleret';
  $('[data-checkin]', card).disabled = true;
  toast('Bookingen er annulleret, og lokalet er frigivet.');
});
// Tjek ind → Tjek ud → Tjekket ud (kun visuelt i prototypen)
$('#bookings').addEventListener('click', e => {
  const b = e.target.closest('[data-checkin]');
  if (!b) return;
  const card = b.closest('.booking');
  const now = new Date().toTimeString().slice(0, 5);
  const label = $('[data-t="checkin"]', card);
  if (!card.classList.contains('is-checked-in')) {
    card.classList.add('is-checked-in');
    $('.tag--checkin', card).classList.add('tag--done');
    label.textContent = `Tjekket ind kl. ${now}`;
    b.textContent = 'Tjek ud';
    b.classList.replace('btn--primary', 'btn--ghost');
    $('[data-cancel]', card).disabled = true;
    toast('Du er tjekket ind. Husk at tjekke ud, når I går.');
  } else {
    label.textContent = `Tjekket ud kl. ${now}`;
    b.textContent = 'Tjekket ud';
    b.disabled = true;
    toast('Du er tjekket ud, og lokalet er frigivet.');
  }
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

/* ---------- Bruger og rolle (fra login) ---------- */
function applyRole() {
  $('#role-pill').textContent = isStudent ? 'Elev' : 'Underviser';
  $('#avatar').textContent = currentUser.initials;
  $('#avatar').title = currentUser.name;
  if (!isStudent) return;
  // Elever må kun booke grupperum: lås lokaletype-filteret
  filters.elements.type.value = STUDENT_ROOM_TYPE;
  $$('input[name="type"]', filters).forEach(input => (input.disabled = input.value !== STUDENT_ROOM_TYPE));
  // Fast valg: menuen kan ikke åbnes, da elever kun har én mulighed
  const typeMenu = $('.filter--type', filters);
  const typeSummary = $('summary', typeMenu);
  typeSummary.setAttribute('aria-disabled', 'true');
  typeSummary.title = 'Som elev kan du kun booke grupperum';
  typeSummary.addEventListener('click', e => e.preventDefault());
}
$('[data-logout]').addEventListener('click', () => {
  sessionStorage.removeItem('ekUser');
  location.href = 'login.html';
});

/* ---------- Dark mode ---------- */
const themeButton = $('[data-theme-toggle]');
const syncThemeButton = () => {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeButton.setAttribute('aria-pressed', dark);
  themeButton.title = dark ? 'Skift til lyst tema' : 'Skift til mørkt tema';
};
themeButton.addEventListener('click', () => { toggleTheme(); syncThemeButton(); });

// Start altid på dagens dato
const today = new Date();
dag.value = [today.getFullYear(), today.getMonth() + 1, today.getDate()]
  .map((n, i) => String(n).padStart(i ? 2 : 4, '0')).join('-');

if (currentUser) {
  syncThemeButton();
  applyRole();
  syncFilters();
  syncNav();
}
