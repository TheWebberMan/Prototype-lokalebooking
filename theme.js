/* Dark mode: køres i <head>, så siden ikke blinker lyst før mørkt tema sættes.
   Følger systemets indstilling, indtil brugeren selv vælger med knappen. */
const savedTheme = localStorage.getItem('ekTheme');
const prefersDark = matchMedia('(prefers-color-scheme: dark)').matches;
document.documentElement.dataset.theme = savedTheme || (prefersDark ? 'dark' : 'light');

function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('ekTheme', next);
  return next;
}
