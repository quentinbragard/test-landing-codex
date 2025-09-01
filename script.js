// Menu avatar déroulant
const avatar = document.getElementById('avatar-menu');
const avatarBtn = avatar?.querySelector('.avatar__btn');
avatarBtn?.addEventListener('click', (e) => {
  const open = avatar.classList.toggle('open');
  avatarBtn.setAttribute('aria-expanded', String(open));
});
document.addEventListener('click', (e) => {
  if (!avatar.contains(e.target)) {
    avatar.classList.remove('open');
    avatarBtn?.setAttribute('aria-expanded', 'false');
  }
});

// Menu mobile
const navToggle = document.querySelector('.nav__toggle');
const navLinks = document.querySelector('.nav__links');
navToggle?.addEventListener('click', () => {
  const opened = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(opened));
});

// Recherche simple : filtre cartes, lignes de tableau et témoignages
const searchInput = document.getElementById('site-search');
const searchableSelectors = [
  '.card',
  'tbody tr',
  '.t-card',
];
const debounce = (fn, wait = 160) => {
  let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), wait); };
};
const filterContent = () => {
  const q = (searchInput.value || '').trim().toLowerCase();
  const all = document.querySelectorAll(searchableSelectors.join(','));
  if (!q) { all.forEach(el => el.classList.remove('hidden')); return; }
  all.forEach((el) => {
    const hay = (el.getAttribute('data-search') || el.textContent || '').toLowerCase();
    if (hay.includes(q)) el.classList.remove('hidden'); else el.classList.add('hidden');
  });
};
searchInput?.addEventListener('input', debounce(filterContent));

// Ancre douce
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id && id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.pushState(null, '', id);
      }
    }
  });
});

// Placeholder pour "Nouveau projet" (peut être relié à un formulaire)
document.getElementById('btn-nouveau-projet')?.addEventListener('click', (e) => {
  const hash = '#nouveau-projet';
  if (location.hash !== hash) {
    e.preventDefault();
    alert('Créer un nouveau projet IA : définissez vos objectifs, vos données et vos cas d’usage prioritaires.');
  }
});

