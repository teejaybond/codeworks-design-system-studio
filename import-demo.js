const fields = [{key:'name',label:'Project name',required:true},{key:'team',label:'Team',required:true},{key:'status',label:'Status'}];
const { parseCsv, mapCsvRows, mappingError } = StudioCsv;
let step = 'file', parsed = null, mapping = {}, fileName = '';
const recent = [];
const error = document.getElementById('import-error');
const next = document.getElementById('import-next'), back = document.getElementById('import-back'), reset = document.getElementById('import-reset');
function message(text) { error.textContent = text; error.hidden = !text; }
function show(stage) {
  step = stage;
  ['file','mapping','review','confirm','done'].forEach(s => { document.getElementById(s + '-stage').hidden = s !== stage; });
  document.querySelectorAll('[data-step]').forEach(el => {
    if (el.dataset.step === stage) el.setAttribute('aria-current','step'); else el.removeAttribute('aria-current');
  });
  back.hidden = !['mapping','review','confirm'].includes(stage);
  next.hidden = stage === 'done'; reset.hidden = stage !== 'done';
  next.disabled = stage === 'file' && !parsed;
  next.textContent = stage === 'confirm' ? 'Confirm import' : stage === 'file' ? 'Validate and preview' : 'Continue';
  message('');
}
function load(text, name) {
  parsed = null; fileName = ''; mapping = {};
  try {
    parsed = parseCsv(text, 1000); fileName = name;
    const used = new Set(), normalize = s => s.toLowerCase().replace(/[^a-z0-9]/g,'');
    fields.forEach(field => {
      const index = parsed.headers.findIndex((h,i) => !used.has(i) && [normalize(field.key),normalize(field.label)].includes(normalize(h)));
      if (index >= 0) used.add(index);
      mapping[field.key] = index < 0 ? '' : String(index);
    });
    message('');
  } catch (e) { message(e.message); }
  document.getElementById('file-info').textContent = parsed ? fileName + ' · ' + parsed.rows.length + ' records' : '';
  next.disabled = !parsed;
}
async function readFile(file) {
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) { parsed = null; next.disabled = true; message('Choose a file smaller than 5 MB.'); return; }
  try { load(await file.text(), file.name); } catch(e) { message('Unable to read file.'); }
}
document.getElementById('csv-file').onchange = e => readFile(e.target.files[0]);
const zone = document.getElementById('import-dropzone');
zone.ondragover = e => { e.preventDefault(); zone.dataset.dragging = 'true'; };
zone.ondragleave = e => { if (!zone.contains(e.relatedTarget)) zone.dataset.dragging = 'false'; };
zone.ondrop = e => { e.preventDefault(); zone.dataset.dragging = 'false'; readFile(e.dataTransfer.files[0]); };
document.getElementById('download-template').onclick = () => {
  const blob = new Blob(['Project name,Team,Status\nNorthstar,Design,Active\n'], {type:'text/csv;charset=utf-8'});
  const url = URL.createObjectURL(blob), link = document.createElement('a');
  link.href = url; link.download = 'project-import-template.csv'; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
document.getElementById('sample-file').onclick = () => load('Project name,Team,Status\nNorthstar,Design,Active\nAtlas,Engineering,Review\nHarbor,Operations,Planning', 'sample.csv');
function renderMapping() {
  const root = document.getElementById('mapping-fields'); root.replaceChildren();
  fields.forEach(field => {
    const label = document.createElement('label'), select = document.createElement('select');
    label.textContent = field.label + (field.required ? ' *' : '');
    select.add(new Option('Skip field',''));
    parsed.headers.forEach((h,i) => select.add(new Option(h || 'Column ' + (i+1), String(i))));
    select.value = mapping[field.key] || '';
    select.onchange = () => { mapping[field.key] = select.value; };
    label.append(select); root.append(label);
  });
}
function renderReview() {
  const rows = mapCsvRows(parsed.rows, fields, mapping), active = fields.filter(f => mapping[f.key] !== '');
  document.getElementById('review-count').textContent = rows.length + ' records. Showing up to 10.';
  const head = document.createElement('tr');
  active.forEach(f => { const th = document.createElement('th'); th.scope = 'col'; th.textContent = f.label; head.append(th); });
  document.getElementById('review-head').replaceChildren(head);
  const body = document.getElementById('review-body'); body.replaceChildren();
  rows.slice(0,10).forEach(row => {
    const tr = document.createElement('tr');
    active.forEach(f => { const td = document.createElement('td'); td.textContent = row[f.key]; tr.append(td); }); body.append(tr);
  });
}
next.onclick = () => {
  if (step === 'file' && parsed) { renderMapping(); show('mapping'); }
  else if (step === 'mapping') {
    const problem = mappingError(fields, mapping); if (problem) { message(problem); return; }
    renderReview(); show('review');
  } else if (step === 'review') {
    document.getElementById('confirm-info').textContent = 'Prepare ' + parsed.rows.length + ' records from ' + fileName + '?';
    show('confirm');
  } else if (step === 'confirm') {
    document.getElementById('done-info').textContent = parsed.rows.length + ' records prepared locally. No data was sent.';
    recent.unshift({ name: fileName, count: parsed.rows.length, time: new Date() });
    const results = document.getElementById('recent-results');
    results.replaceChildren(); results.className = 'recent-list';
    recent.forEach(item => {
      const row = document.createElement('div'), name = document.createElement('strong'), detail = document.createElement('span');
      name.textContent = item.name; detail.textContent = item.count + ' records · ' + item.time.toLocaleTimeString();
      row.append(name, detail); results.append(row);
    });
    show('done');
  }
};
back.onclick = () => show(step === 'confirm' ? 'review' : step === 'review' ? 'mapping' : 'file');
reset.onclick = () => { parsed = null; mapping = {}; fileName = ''; document.getElementById('csv-file').value = ''; document.getElementById('file-info').textContent = ''; show('file'); };
show('file');
