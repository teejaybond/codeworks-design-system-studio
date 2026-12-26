const messages = {info:'Your workspace is ready.', success:'Changes saved successfully.', warning:'Review your settings.', error:'Unable to save changes.'};
function notify(tone, message = messages[tone]) {
  const notice = document.createElement('div');
  notice.className = 'feedback-toast ' + tone;
  notice.setAttribute('role', tone === 'error' ? 'alert' : 'status');
  const text = document.createElement('span'); text.textContent = message;
  const close = document.createElement('button'); close.type = 'button'; close.textContent = '×';
  close.setAttribute('aria-label', 'Dismiss notification');
  notice.append(text, close); document.getElementById('feedback-toasts').append(notice);
  const timer = setTimeout(() => notice.remove(), 6000);
  close.onclick = () => { clearTimeout(timer); notice.remove(); };
}
document.querySelectorAll('[data-tone]').forEach(button => button.onclick = () => notify(button.dataset.tone));
let task;
const run = document.getElementById('run-progress');
function progress(value) {
  document.getElementById('progress-value').textContent = value + '%';
  document.getElementById('progress-fill').style.width = value + '%';
  document.querySelector('.feedback-track').setAttribute('aria-valuenow', value);
}
run.onclick = () => {
  clearInterval(task); let value = 0; progress(value); run.disabled = true;
  task = setInterval(() => {
    value = Math.min(100, value + 10); progress(value);
    if (value === 100) { clearInterval(task); run.disabled = false; notify('success'); }
  }, 180);
};
const loading = document.getElementById('toggle-loading');
loading.onclick = () => {
  const skeleton = document.getElementById('skeleton-demo');
  const loaded = !skeleton.hidden;
  skeleton.hidden = loaded; document.getElementById('loaded-demo').hidden = !loaded;
  loading.textContent = loaded ? 'Show loading state' : 'Show loaded state';
};
document.getElementById('empty-action').onclick = () => notify('info', 'Connect this action to your project creation flow.');
