/* ===================== 1. PRELOADER ===================== */
const pre    = document.getElementById('pre');
const preNum = document.getElementById('preNum');
const pills  = document.querySelectorAll('.ppill');
const site   = document.getElementById('site');
let count    = 0;
const thresholds = [12, 26, 42, 56, 72, 88];
document.body.style.overflow = 'hidden';

function tickCounter() {
  count += Math.ceil(Math.random() * 3 + 1);
  if (count > 100) count = 100;
  preNum.textContent = count;
  thresholds.forEach((t, i) => { if (count >= t) pills[i].classList.add('on'); });
  if (count < 100) { setTimeout(tickCounter, 35); }
  else { setTimeout(finishPreloader, 500); }
}

function finishPreloader() {
  pre.classList.add('gone');
  site.style.opacity = '1';
  document.body.style.overflow = '';
  startRolodex();
}
tickCounter();

/* ===================== 2. LIVE CLOCK ===================== */
function updateClock() {
  const now = new Date();
  const hh  = String(now.getHours()).padStart(2,'0');
  const mm  = String(now.getMinutes()).padStart(2,'0');
  const timeStr = `${hh}:${mm}`;
  const dateStr = now.toLocaleDateString('en-US',{month:'short',day:'numeric'});
  document.getElementById('tTime').textContent = timeStr;
  document.getElementById('tDate').textContent  = dateStr;
  const ft = document.getElementById('footTime');
  if (ft) ft.textContent = `Local time · ${timeStr}`;
}
updateClock();
setInterval(updateClock, 1000);

/* ===================== 3. PULL-CORD DARK MODE ===================== */
const cordWrap = document.getElementById('cordWrap');
const cordRope = document.getElementById('cordRope');
const html     = document.documentElement;
const saved    = localStorage.getItem('ak-theme');
if (saved) html.setAttribute('data-theme', saved);

cordWrap.addEventListener('click', () => {
  cordRope.classList.add('pull');
  setTimeout(() => cordRope.classList.remove('pull'), 220);
  const isDark = html.getAttribute('data-theme') === 'dark';
  const next   = isDark ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('ak-theme', next);
});

/* ===================== 4. HEADER SCROLL ===================== */
const hdr = document.getElementById('hdr');
window.addEventListener('scroll', () => {
  hdr.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

/* ===================== 5. FULLSCREEN NAV ===================== */
const menuBtn = document.getElementById('menuBtn');
const fnav    = document.getElementById('fnav');

function openNav()  { fnav.classList.add('open');    document.body.style.overflow = 'hidden'; }
function closeNav() { fnav.classList.remove('open'); document.body.style.overflow = ''; }

menuBtn.addEventListener('click', openNav);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });

fnav.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    closeNav();
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    setTimeout(() => { window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' }); }, 350);
  });
});

document.querySelectorAll('a[href^="#"]').forEach(a => {
  if (a.closest('.fnav')) return;
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
  });
});

/* ===================== 6. ROLODEX ===================== */
const roles = [
  'AI & Full‑Stack Developer',
  'Azure Certified (AZ‑900)',
  'Machine Learning Builder',
  'C++ DSA Problem Solver',
  'Web Accessibility Advocate'
];
let roloIdx   = 0;
const roloFace  = document.getElementById('roloFace');
const roloIdxEl = document.getElementById('roloIdx');

function startRolodex() {
  setInterval(() => {
    roloFace.style.transition = 'transform .35s cubic-bezier(.4,0,.2,1), opacity .35s';
    roloFace.style.transform  = 'translateY(-110%)';
    roloFace.style.opacity    = '0';
    setTimeout(() => {
      roloIdx = (roloIdx + 1) % roles.length;
      roloFace.textContent      = roles[roloIdx];
      roloIdxEl.textContent     = `(0${roloIdx + 1}/05)`;
      roloFace.style.transition = 'none';
      roloFace.style.transform  = 'translateY(110%)';
      roloFace.style.opacity    = '0';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          roloFace.style.transition = 'transform .35s cubic-bezier(.4,0,.2,1), opacity .35s';
          roloFace.style.transform  = 'translateY(0)';
          roloFace.style.opacity    = '1';
        });
      });
    }, 370);
  }, 3000);
}

/* ===================== 7. SCROLL REVEAL ===================== */
function setupReveal() {
  const selectors = ['.work-hdr','.door','.skills .sec-h2','.sk-card','.tl-entry','.foot-status','.foot-h2','.foot-desc','.foot-cta','.foot-cols'];
  selectors.forEach(sel => { document.querySelectorAll(sel).forEach(el => el.classList.add('reveal')); });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); obs.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

  const doorObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        document.querySelectorAll('.door').forEach((d, i) => { setTimeout(() => d.classList.add('vis'), i * 70); });
        doorObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  const firstDoor = document.querySelector('.door');
  if (firstDoor) doorObs.observe(firstDoor);
}
setupReveal();

/* ===================== 8. TIMELINE DIAL ===================== */
const tlEntries = document.querySelectorAll('.tl-entry');
const dialYear  = document.getElementById('dialYear');
const dialCtr   = document.getElementById('dialCtr');

const dialObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const yr  = e.target.getAttribute('data-year');
      const idx = e.target.getAttribute('data-idx');
      if (dialYear && yr)  dialYear.textContent = yr;
      if (dialCtr  && idx) dialCtr.textContent  = `0${idx} / 0${tlEntries.length}`;
    }
  });
}, { threshold: 0.55 });
tlEntries.forEach(el => dialObs.observe(el));

/* ===================== 9. DOOR MOBILE TAP ===================== */
document.querySelectorAll('.door').forEach(door => {
  door.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      const isOpen = door.classList.contains('tapped');
      document.querySelectorAll('.door.tapped').forEach(d => d.classList.remove('tapped'));
      if (!isOpen) door.classList.add('tapped');
    }
  });
});

const mStyle = document.createElement('style');
mStyle.textContent = `
@media(max-width:768px){
  .door.tapped .door-front{opacity:0;transform:scale(.96)}
  .door.tapped .door-back{opacity:1}
}`;
document.head.appendChild(mStyle);

/* ===================== 10. CONSOLE ===================== */
console.log('%c 👋 Anirudh Kaushik — Portfolio ','background:#262626;color:#f3f1ed;font-size:14px;font-weight:700;padding:8px 18px;border-radius:4px');
console.log('%c Built with vanilla HTML, CSS & JavaScript. No frameworks.','color:#8a857e;font-size:11px');
