const projects = [
  ['Northstar','Design','Active'], ['Atlas','Engineering','Active'], ['Aurora','Research','Review'],
  ['Harbor','Operations','Planning'], ['Beacon','Design','Review'], ['Summit','Engineering','Active'],
  ['Cedar','Operations','Planning'], ['Orbit','Research','Active']
].map(([name,team,status],i) => ({ id: i+1, name, team, status }));
const selected = new Set();
const search = document.getElementById('records-search'), filter = document.getElementById('status-filter');
let page = 1, key = 'name', direction = 1, visiblePage = [];
function render() {
  const rows = projects.filter(p => (!filter.value || p.status === filter.value) &&
    Object.values(p).join(' ').toLowerCase().includes(search.value.toLowerCase().trim()))
    .sort((a,b) => direction * a[key].localeCompare(b[key]));
  const last = Math.max(1, Math.ceil(rows.length / 4)); page = Math.min(page, last);
  visiblePage = rows.slice((page-1)*4, page*4);
  const body = document.getElementById('record-rows'); body.replaceChildren();
  visiblePage.forEach(p => {
    const tr = document.createElement('tr'), checkCell = document.createElement('td'), check = document.createElement('input');
    check.type = 'checkbox'; check.checked = selected.has(p.id); check.setAttribute('aria-label', 'Select ' + p.name);
    check.onchange = () => { if (check.checked) selected.add(p.id); else selected.delete(p.id); render(); };
    checkCell.append(check); tr.append(checkCell);
    [p.name,p.team,p.status].forEach((v,i) => {
      const td = document.createElement('td');
      if (i === 2) { const badge = document.createElement('span'); badge.className = 'data-badge ' + v.toLowerCase(); badge.textContent = v; td.append(badge); }
      else if (i === 0) {
        const name = document.createElement('span'), mark = document.createElement('span');
        name.className = 'project-name'; mark.className = 'project-mark'; mark.textContent = v[0]; mark.setAttribute('aria-hidden','true');
        name.append(mark, v); td.append(name);
      } else td.textContent = v;
      tr.append(td);
    });
    const actionCell = document.createElement('td'), actions = document.createElement('div');
    actions.className = 'record-actions';
    ['View','Edit','Archive'].forEach(action => {
      const button = document.createElement('button'); button.type = 'button'; button.textContent = action;
      button.className = 'record-action ' + action.toLowerCase(); button.setAttribute('aria-label', action + ' ' + p.name);
      button.onclick = () => openRecord(p, action); actions.append(button);
    });
    actionCell.append(actions); tr.append(actionCell); body.append(tr);
  });
  if (!visiblePage.length) { const tr = document.createElement('tr'), td = document.createElement('td'); td.colSpan = 5; td.textContent = 'No records found.'; tr.append(td); body.append(tr); }
  const all = document.getElementById('select-page');
  all.checked = !!visiblePage.length && visiblePage.every(p => selected.has(p.id));
  all.indeterminate = !all.checked && visiblePage.some(p => selected.has(p.id));
  document.getElementById('selection-count').textContent = selected.size + ' selected';
  document.getElementById('page-info').textContent = 'Page ' + page + ' of ' + last;
  document.getElementById('previous').disabled = page === 1;
  document.getElementById('next').disabled = page === last;
  document.querySelectorAll('[data-sort]').forEach(b => {
    if (b.dataset.sort === key) b.parentElement.setAttribute('aria-sort', direction === 1 ? 'ascending' : 'descending');
    else b.parentElement.removeAttribute('aria-sort');
  });
}
search.oninput = filter.onchange = () => { page = 1; render(); };
document.querySelectorAll('[data-sort]').forEach(b => b.onclick = () => { direction = key === b.dataset.sort ? -direction : 1; key = b.dataset.sort; page = 1; render(); });
document.getElementById('select-page').onchange = e => { visiblePage.forEach(p => e.target.checked ? selected.add(p.id) : selected.delete(p.id)); render(); };
document.getElementById('previous').onclick = () => { page--; render(); };
document.getElementById('next').onclick = () => { page++; render(); };
const recordDialog = document.getElementById('record-dialog'), recordForm = document.getElementById('record-form');
let currentRecord, currentAction;
function openRecord(record, action) {
  currentRecord = record; currentAction = action;
  document.getElementById('record-title').textContent = action + ' project';
  document.getElementById('record-description').textContent = action === 'Archive' ? 'Archive ' + record.name + ' in this preview?' : record.name + ' · Project details';
  recordForm.hidden = action === 'Archive';
  document.getElementById('edit-name').value = record.name;
  document.getElementById('edit-team').value = record.team;
  document.getElementById('edit-status').value = record.status;
  Array.from(recordForm.elements).forEach(el => el.disabled = action !== 'Edit');
  document.getElementById('record-confirm').hidden = action === 'View';
  document.getElementById('record-confirm').textContent = action === 'Edit' ? 'Save changes' : 'Archive';
  document.getElementById('record-cancel').textContent = action === 'View' ? 'Close' : 'Cancel';
  recordDialog.showModal();
}
document.getElementById('record-close').onclick = document.getElementById('record-cancel').onclick = () => recordDialog.close();
document.getElementById('record-confirm').onclick = () => {
  if (currentAction === 'Edit') {
    if (!recordForm.reportValidity()) return;
    currentRecord.name = document.getElementById('edit-name').value;
    currentRecord.team = document.getElementById('edit-team').value;
    currentRecord.status = document.getElementById('edit-status').value;
  } else if (currentAction === 'Archive') {
    const index = projects.indexOf(currentRecord);
    if (index >= 0) projects.splice(index, 1);
    selected.delete(currentRecord.id);
  }
  document.getElementById('record-feedback').textContent = currentAction === 'Edit' ? 'Project updated in this preview.' : 'Project archived in this preview.';
  recordDialog.close(); render();
};
recordForm.onsubmit = e => { e.preventDefault(); document.getElementById('record-confirm').click(); };
render();
