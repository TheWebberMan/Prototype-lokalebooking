/* Fake-login til prototypen. Brugerne er hardcoded – kun til demo, ikke rigtig sikkerhed. */
const USERS = [
  { username: 'laerer', password: 'laerer123', role: 'teacher', name: 'Emma Sørensen', initials: 'ES' },
  { username: 'elev',   password: 'elev123',   role: 'student', name: 'Mads Holm',     initials: 'MH' }
];

const form = document.querySelector('#login-form');
const error = document.querySelector('#login-error');

form.addEventListener('submit', e => {
  e.preventDefault();
  const username = form.username.value.trim();
  const password = form.password.value;
  const user = USERS.find(u => u.username === username && u.password === password);

  if (!user) {
    error.hidden = false;
    form.password.value = '';
    form.password.focus();
    return;
  }
  const { role, name, initials } = user;
  sessionStorage.setItem('ekUser', JSON.stringify({ role, name, initials }));
  location.href = 'index.html';
});

form.addEventListener('input', () => (error.hidden = true));
