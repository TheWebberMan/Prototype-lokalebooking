/* Køres i <head> før siden tegnes: send ikke-loggede brugere til login
   og sæt rollen på <html>, så CSS kan tilpasse visningen. */
const currentUser = JSON.parse(sessionStorage.getItem('ekUser') || 'null');
if (!currentUser) location.replace('login.html');
else document.documentElement.dataset.role = currentUser.role;

const isStudent = currentUser?.role === 'student';
const STUDENT_ROOM_TYPE = 'Grupperum';
