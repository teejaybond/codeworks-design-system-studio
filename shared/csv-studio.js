/* Standalone Studio copy of csv.js for file:// browsing. */
const StudioCsv = (() => {
// Comma separated values with quoted fields, escaped quotes and embedded newlines.
function parseCsv(text, maxRows = 1000) {
  text = text.replace(/^\uFEFF/, '');
  const records = [];
  let row = [], cell = '', quoted = false, closed = false;
  function finishCell() { row.push(cell); cell = ''; closed = false; }
  function finishRow() {
    finishCell();
    if (row.some(value => value.trim() !== '')) records.push(row);
    row = [];
    if (records.length > maxRows + 1) throw new Error(`The file exceeds the limit of ${maxRows} data rows.`);
  }
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') { quoted = false; closed = true; }
      else cell += c;
    } else if (c === '"' && !cell && !closed) quoted = true;
    else if (c === ',') finishCell();
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; finishRow(); }
    else if (closed && /\s/.test(c)) continue;
    else if (closed || c === '"') throw new Error('Invalid CSV quoting.');
    else cell += c;
  }
  if (quoted) throw new Error('A quoted CSV field was not closed.');
  if (cell || row.length || closed) finishRow();
  if (records.length < 2) throw new Error('Include a header row and at least one data row.');
  const headers = records.shift().map(v => v.trim());
  if (records.some(r => r.length !== headers.length)) throw new Error('Every row must have the same number of columns as the header.');
  return { headers, rows: records };
}

function mapCsvRows(rows, fields, mapping) {
  return rows.map(row => Object.fromEntries(fields.filter(field => mapping[field.key] !== '' && mapping[field.key] != null).map(field =>
    [field.key, row[Number(mapping[field.key])] ?? ''])));
}

function mappingError(fields, mapping) {
  if (fields.some(field => field.required && (mapping[field.key] === '' || mapping[field.key] == null))) return 'Map every required field.';
  const values = fields.map(field => mapping[field.key]).filter(v => v !== '' && v != null);
  if (new Set(values).size !== values.length) return 'Each CSV column can be mapped only once.';
  if (!values.length) return 'Map at least one field.';
  return '';
}

return { parseCsv, mapCsvRows, mappingError };
})();
