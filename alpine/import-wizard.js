import { parseCsv, mapCsvRows, mappingError } from '../shared/csv.js';

export default function dsImportWizard({ fields, maxRows = 1000, method = null }) {
  return {
    fields, maxRows, method, step: 'file', fileName: '', headers: [], rows: [], mapping: {}, error: '', busy: false,
    get mapped() { return mapCsvRows(this.rows, this.fields, this.mapping); },
    async read(file) {
      if (!file) return;
      this.error = ''; this.fileName = ''; this.rows = []; this.headers = [];
      if (file.size > 5 * 1024 * 1024) { this.error = 'Choose a CSV file smaller than 5 MB.'; return; }
      this.busy = true;
      try {
        const parsed = parseCsv(await file.text(), this.maxRows);
        this.headers = parsed.headers; this.rows = parsed.rows; this.fileName = file.name;
        const normalize = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
        const used = new Set();
        this.mapping = Object.fromEntries(this.fields.map(field => {
          const index = parsed.headers.findIndex((h,i) => !used.has(i) && [normalize(field.key), normalize(field.label)].includes(normalize(h)));
          if (index >= 0) used.add(index);
          return [field.key, index < 0 ? '' : String(index)];
        }));
      } catch (e) { this.error = e.message || 'Unable to read file.'; }
      finally { this.busy = false; }
    },
    next() {
      this.error = this.step === 'file' ? (this.fileName ? '' : 'Choose a CSV file first.') : this.step === 'mapping' ? mappingError(this.fields, this.mapping) : '';
      if (!this.error) this.step = this.step === 'file' ? 'mapping' : this.step === 'mapping' ? 'review' : 'confirm';
    },
    back() { this.error = ''; this.step = this.step === 'confirm' ? 'review' : this.step === 'review' ? 'mapping' : 'file'; },
    async confirm() {
      this.busy = true; this.error = '';
      try {
        const rows = JSON.parse(JSON.stringify(this.mapped));
        if (this.method) {
          const result = await this.$wire.call(this.method, rows);
          if (!result?.ok) throw new Error(result?.message || 'Import was not confirmed by the server.');
        } else this.$dispatch('import-ready', { rows });
        this.step = 'done';
      } catch (e) { this.error = e.message || 'Import failed.'; }
      finally { this.busy = false; }
    },
    reset() {
      this.step = 'file'; this.fileName = ''; this.headers = []; this.rows = []; this.mapping = {}; this.error = '';
      if (this.$refs.file) this.$refs.file.value = '';
    }
  };
}
