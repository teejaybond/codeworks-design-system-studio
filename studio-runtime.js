const studioTheme = document.getElementById('theme');
function applyStudioTheme(dark) {
  document.body.dataset.theme = dark ? 'dark' : 'light';
  document.body.style.background = dark ? '#142033' : '';
  document.body.style.color = dark ? '#edf2fa' : '';
  studioTheme.textContent = dark ? 'Light preview' : 'Dark preview';
  studioTheme.setAttribute('aria-pressed', String(dark));
}
try { applyStudioTheme(localStorage.getItem('studio-theme') === 'dark'); } catch(e) { applyStudioTheme(false); }
studioTheme.onclick = () => {
  const dark = document.body.dataset.theme !== 'dark'; applyStudioTheme(dark);
  try { localStorage.setItem('studio-theme', dark ? 'dark' : 'light'); } catch(e) {}
};
