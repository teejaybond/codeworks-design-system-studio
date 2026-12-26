import { fieldDescription } from './FormField';
type Range = { start: string; end: string };
type Props = { id: string; label: string; value: Range; onChange: (value: Range) => void; min?: string; max?: string; disabled?: boolean; hint?: string; error?: string; name?: string };
export function DateRangePicker({ id, label, value, onChange, min, max, disabled, hint, error, name }: Props) {
  const description = fieldDescription(id, hint, error);
  return <fieldset className="ds-field" disabled={disabled} aria-describedby={description}>
    <legend className="ds-field-label">{label}</legend>
    <div className="ds-date-range">
      <div className="ds-date-part">
        <label className="ds-date-part-label" htmlFor={`${id}-start`}>Start date</label>
        <input id={`${id}-start`} type="date" className="ds-input ds-date-input" name={name ? `${name}[start]` : undefined}
          value={value.start} min={min} max={value.end && (!max || value.end < max) ? value.end : max}
          aria-invalid={error ? true : undefined} aria-describedby={description} onChange={e => onChange({...value, start: e.target.value})} />
      </div>
      <div className="ds-date-part">
        <label className="ds-date-part-label" htmlFor={`${id}-end`}>End date</label>
        <input id={`${id}-end`} type="date" className="ds-input ds-date-input" name={name ? `${name}[end]` : undefined}
          value={value.end} min={value.start && (!min || value.start > min) ? value.start : min} max={max}
          aria-invalid={error ? true : undefined} aria-describedby={description} onChange={e => onChange({...value, end: e.target.value})} />
      </div>
    </div>
    {hint && <p id={`${id}-hint`} className="ds-field-hint">{hint}</p>}
    {error && <p id={`${id}-error`} className="ds-field-error">{error}</p>}
  </fieldset>;
}
