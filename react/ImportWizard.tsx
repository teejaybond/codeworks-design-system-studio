import { useId, useState } from 'react';
import { parseCsv, mapCsvRows, mappingError, type ImportField } from '../shared/csv.js';
import { Stepper } from './Stepper';
import { Button } from './Button';
import { FormActions } from './FormActions';

const steps = [{id:'file',label:'Upload'}, {id:'mapping',label:'Validate'}, {id:'review',label:'Preview'}, {id:'confirm',label:'Confirm'}, {id:'done',label:'Results'}];
type Props = { fields: ImportField[]; onImport: (rows: Record<string, string>[]) => Promise<void>; maxRows?: number; templateUrl?: string };
export function ImportWizard({ fields, onImport, maxRows = 1000, templateUrl }: Props) {
  const fileId = useId();
  const [step, setStep] = useState('file');
  const [fileName, setFileName] = useState('');
  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<string[][]>([]);
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function read(file?: File) {
    if (!file) return;
    setError(''); setFileName(''); setRows([]); setHeaders([]);
    if (file.size > 5 * 1024 * 1024) { setError('Choose a CSV file smaller than 5 MB.'); return; }
    setBusy(true);
    try {
      const parsed = parseCsv(await file.text(), maxRows);
      setHeaders(parsed.headers); setRows(parsed.rows); setFileName(file.name);
      const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
      const used = new Set<number>();
      setMapping(Object.fromEntries(fields.map(field => {
        const index = parsed.headers.findIndex((h,i) => !used.has(i) && [normalize(field.key), normalize(field.label)].includes(normalize(h)));
        if (index >= 0) used.add(index);
        return [field.key, index < 0 ? '' : String(index)];
      })));
    } catch (e) { setError(e instanceof Error ? e.message : 'Unable to read file.'); }
    finally { setBusy(false); }
  }
  function next() {
    const problem = step === 'mapping' ? mappingError(fields, mapping) : !fileName ? 'Choose a CSV file first.' : '';
    if (problem) { setError(problem); return; }
    setError(''); setStep(step === 'file' ? 'mapping' : 'review');
  }
  async function confirm() {
    setBusy(true); setError('');
    try { await onImport(mapCsvRows(rows, fields, mapping)); setStep('done'); }
    catch (e) { setError(e instanceof Error ? e.message : 'Import failed. Review the data and try again.'); }
    finally { setBusy(false); }
  }
  function reset() { setStep('file'); setFileName(''); setHeaders([]); setRows([]); setMapping({}); setError(''); }
  const mapped = mapCsvRows(rows, fields, mapping);
  return <section className="ds-form-section">
    <header className="ds-import-heading"><div><h2 className="ds-form-section-title">Import CSV</h2><p className="ds-form-section-description">Upload, map and review your records.</p></div>
      {templateUrl && <a href={templateUrl} download className="ds-nav-link">Download template</a>}
    </header>
    <div className="ds-import-steps"><Stepper steps={steps} current={step} /></div>
    <div className="ds-import-layout"><div className="ds-import-main">
    {error && <p role="alert" className="ds-field-error">{error}</p>}
    {step === 'file' && <div className="ds-field"><label className="ds-field-label" htmlFor={fileId}>CSV file</label>
      <div className="ds-upload-zone" onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); if (!busy) void read(e.dataTransfer.files[0]); }}>
        <p className="ds-upload-title">Drop your CSV file here</p><p className="ds-field-hint">or select a file from your device</p>
        <input id={fileId} type="file" accept=".csv,text/csv" className="ds-file-input" disabled={busy} onChange={e => void read(e.target.files?.[0])} />
        <label htmlFor={fileId} className="ds-file-trigger">Browse files</label>
      </div>
      <p className="ds-field-hint">{fileName || `Up to 5 MB and ${maxRows} data rows.`}</p>
    </div>}
    {step === 'mapping' && <div className="ds-field">{fields.map(field => <label key={field.key} className="ds-field">
      <span className="ds-field-label">{field.label}{field.required ? ' *' : ''}</span>
      <select className="ds-select" value={mapping[field.key] ?? ''} onChange={e => setMapping({...mapping, [field.key]: e.target.value})}>
        <option value="">Skip field</option>{headers.map((h,i) => <option key={i} value={i}>{h || `Column ${i+1}`}</option>)}
      </select>
    </label>)}</div>}
    {step === 'review' && <div><p className="mb-3 text-sm text-muted">Reviewing {mapped.length} records. Showing up to 10.</p>
      <div className="ds-table-wrap"><table className="ds-table"><thead><tr>{fields.filter(f => mapping[f.key] !== '').map(f => <th key={f.key}>{f.label}</th>)}</tr></thead>
        <tbody>{mapped.slice(0,10).map((row,i) => <tr key={i}>{fields.filter(f => mapping[f.key] !== '').map(f => <td key={f.key}>{row[f.key]}</td>)}</tr>)}</tbody>
      </table></div></div>}
    {step === 'confirm' && <p>Import {rows.length} records from {fileName}?</p>}
    {step === 'done' && <p role="status">Import completed for {rows.length} records.</p>}
    <FormActions>
      {step === 'done' ? <Button onClick={reset}>Import another file</Button> : <>
        {step !== 'file' && <Button variant="secondary" disabled={busy} onClick={() => { setError(''); setStep(step === 'confirm' ? 'review' : step === 'review' ? 'mapping' : 'file'); }}>Back</Button>}
        {step === 'confirm' ? <Button loading={busy} onClick={() => void confirm()}>Confirm import</Button>
          : step === 'review' ? <Button onClick={() => setStep('confirm')}>Continue</Button>
          : <Button disabled={busy || !fileName} onClick={next}>Validate and preview</Button>}
      </>}
    </FormActions>
    </div><aside className="ds-import-guide"><h3 className="ds-form-section-title">Before you import</h3>
      <ul><li>Use the CSV template or include a header row.</li><li>Map each required field to one column.</li><li>Review records before confirming.</li></ul>
      <p className="ds-field-hint">Maximum file size 5 MB. Up to {maxRows} data rows.</p>
    </aside></div>
  </section>;
}
