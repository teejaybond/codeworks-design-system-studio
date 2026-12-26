const app = document.querySelector('.dash-app');
const toggle = document.getElementById('nav-toggle');
const sidebar = document.getElementById('dash-sidebar');
const scrim = document.getElementById('nav-scrim');
const mobile = matchMedia('(max-width: 900px)');
document.querySelector('.dash-search kbd').textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K';
function setNavigation(open, restoreFocus = true) {
  app.classList.toggle('nav-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  scrim.hidden = !open;
  document.querySelector('.dash-body').inert = open;
  if (open) {
    sidebar.setAttribute('role', 'dialog');
    sidebar.setAttribute('aria-modal', 'true');
    sidebar.querySelector('[aria-current="page"]')?.focus();
  } else {
    sidebar.removeAttribute('role');
    sidebar.removeAttribute('aria-modal');
    if (restoreFocus && mobile.matches) toggle.focus();
  }
}
toggle.addEventListener('click', () => setNavigation(!app.classList.contains('nav-open')));
scrim.addEventListener('click', () => setNavigation(false));
document.getElementById('close-navigation').addEventListener('click', () => setNavigation(false));
document.addEventListener('close-dashboard-nav', () => setNavigation(false));
document.addEventListener('keydown', event => {
  if (app.classList.contains('nav-open')) {
    if (event.key === 'Escape') { event.preventDefault(); setNavigation(false); }
    if (event.key === 'Tab') {
      const items = [...sidebar.querySelectorAll('a[href], button:not([disabled]), summary, input:not([disabled])')]
        .filter(item => item.getClientRects().length && !item.closest('details:not([open]) > :not(summary)'));
      if (!items.length) return;
      if (!sidebar.contains(document.activeElement)) { event.preventDefault(); items[0].focus(); }
      else if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1).focus(); }
      else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0].focus(); }
    }
  } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault(); openDashboardSearch();
  }
});
mobile.addEventListener('change', () => setNavigation(false, false));
document.getElementById('dashboard-search').addEventListener('keydown', event => {
  if (event.key === 'Enter') document.querySelector('.dash-records').scrollIntoView({block:'start'});
});
const themeButton = document.getElementById('theme');
function setTheme(dark) {
  document.body.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
}
try { setTheme(localStorage.getItem('studio-theme') === 'dark'); } catch { setTheme(false); }
themeButton.addEventListener('click', () => {
  const dark = document.body.dataset.theme !== 'dark';
  setTheme(dark);
  try { localStorage.setItem('studio-theme', dark ? 'dark' : 'light'); } catch {}
});
// Some mobile emulation layouts expand the layout viewport to fit overflow.
// Measure the visible viewport at its unzoomed scale to keep the shell bounded.
function fitDashboardViewport() {
  const root = document.documentElement;
  if (matchMedia('(max-width: 900px)').matches && window.visualViewport) {
    const viewport = window.visualViewport;
    const width = Math.round(viewport.width * viewport.scale);
    if (width > 0) root.style.setProperty('--dash-viewport-width', width + 'px');
  } else {
    root.style.removeProperty('--dash-viewport-width');
  }
}
fitDashboardViewport();
window.addEventListener('resize', fitDashboardViewport);
window.visualViewport?.addEventListener('resize', fitDashboardViewport);

// Optional local diagnostics: open dashboards.html?layout-check
if (new URLSearchParams(location.search).has('layout-check')) {
  const panel = document.createElement('details');
  panel.style.cssText = 'position:fixed;bottom:8px;left:8px;z-index:1000;width:min(360px,calc(100% - 16px));padding:8px;background:#18243b;color:white;border-radius:8px;font:12px/1.4 monospace';
  const summary = document.createElement('summary');
  summary.textContent = 'Layout diagnostics';
  const report = document.createElement('pre');
  report.style.cssText = 'white-space:pre-wrap;overflow-wrap:anywhere;max-height:35vh;overflow:auto;margin:8px 0 0';
  function measure() {
    const root = document.documentElement;
    const viewport = window.visualViewport;
    const width = root.getBoundingClientRect().width;
    const overflowing = [...document.querySelectorAll('.dash-app *')].filter(element => {
      const rect = element.getBoundingClientRect();
      return getComputedStyle(element).visibility !== 'hidden' && rect.width > 0 &&
        (rect.right > width + 1 || rect.left < -1) &&
        !element.closest('.dash-table-scroll');
    }).slice(0, 12).map(element => element.tagName.toLowerCase() + '.' +
      (element.getAttribute('class') || '').toString().replace(/\s+/g, '.') );
    report.textContent = JSON.stringify({
      innerWidth: window.innerWidth, clientWidth: root.clientWidth,
      rootWidth: Math.round(width), scrollWidth: root.scrollWidth,
      scrollX: window.scrollX, visualWidth: viewport?.width,
      visualScale: viewport?.scale, overflowing
    }, null, 2);
  }
  panel.append(summary, report);
  document.body.append(panel);
  panel.addEventListener('toggle', measure);
  window.addEventListener('resize', measure);
  measure();
}
