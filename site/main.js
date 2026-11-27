// Small progressive enhancements; the site works fully without this file.
const root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Theme toggle (initial theme is set by the inline script in <head> to avoid a flash)
const themeBtn = document.querySelector('.theme-btn');
const syncThemeBtn = () => {
  const light = root.dataset.theme === 'light';
  themeBtn.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
  document.querySelector('meta[name="theme-color"]').content = light ? '#f6f5f0' : '#070807';
};
themeBtn.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  syncThemeBtn();
});
syncThemeBtn();

// Frosted header once the page scrolls
const header = document.querySelector('.top');
const onScroll = () => header.classList.toggle('scrolled', scrollY > 10);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu closes on an outside tap or Esc
const menu = document.querySelector('details.menu');
document.addEventListener('click', (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });

// Shimmer Button parts (see styles.css)
document.querySelectorAll('.btn-primary').forEach((b) =>
  b.insertAdjacentHTML('afterbegin', '<span class="spark-wrap" aria-hidden="true"><span class="spark"></span></span><span class="bd" aria-hidden="true"></span>'));

// "Know more" dialogs: <button data-dialog="id"> opens <dialog id>; clicking the dimmed backdrop closes it
document.querySelectorAll('[data-dialog]').forEach((b) => {
  const d = document.getElementById(b.dataset.dialog);
  b.addEventListener('click', () => d.showModal());
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
});

// Reveal elements as they scroll into view
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Card spotlight follows the pointer
document.querySelectorAll('.card').forEach((c) => c.addEventListener('pointermove', (e) => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--x', `${e.clientX - r.left}px`);
  c.style.setProperty('--y', `${e.clientY - r.top}px`);
}));

// Hero word rotator: cycles the <span>s inside .rotator
document.querySelectorAll('.rotator').forEach((r) => {
  const words = [...r.children];
  let i = 0;
  words[0].classList.add('on');
  if (still) return;
  setInterval(() => {
    words[i].classList.replace('on', 'off');
    const prev = words[i];
    setTimeout(() => prev.classList.remove('off'), 600);
    i = (i + 1) % words.length;
    words[i].classList.add('on');
  }, 2400);
});

// Logo orbit is an SVG animation; stop it for reduced-motion users
if (still) document.querySelectorAll('svg.logo').forEach((s) => s.pauseAnimations());

// Count numbers up once visible: <b data-count="299" data-prefix="₹">
const counter = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    counter.unobserve(e.target);
    const el = e.target, end = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    if (still) { el.textContent = pre + end + suf; continue; }
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / 1400, 1);
      el.textContent = pre + Math.round(end * (1 - (1 - p) ** 3)) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach((el) => counter.observe(el));
