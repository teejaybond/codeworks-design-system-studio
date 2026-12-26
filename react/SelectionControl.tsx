import { useEffect, useMemo, useState } from 'react';
import { FormField, fieldDescription } from './FormField';

export type SelectionOption = { value: string; label: string; disabled?: boolean };
type Props = {
  id: string;
  label: string;
  options: SelectionOption[];
  value: string[];
  onChange: (value: string[]) => void;
  multiple?: boolean;
  name?: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
};

export function SelectionControl({ id, label, options, value, onChange, multiple = false, name, placeholder = 'Search options…', hint, error, disabled }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(-1);
  const filtered = useMemo(() => options.filter(option => option.label.toLocaleLowerCase().includes(query.toLocaleLowerCase().trim())), [options, query]);
  const selected = options.filter(option => value.includes(option.value));
  useEffect(() => {
    if (open && active >= 0) document.getElementById(`${id}-option-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [id, open, active]);
  function close() { setOpen(false); setQuery(''); setActive(-1); }
  function choose(option: SelectionOption) {
    if (option.disabled) return;
    onChange(multiple ? value.includes(option.value) ? value.filter(v => v !== option.value) : [...value, option.value] : [option.value]);
    if (multiple) { setQuery(''); setActive(-1); } else close();
  }
  function move(direction: number) {
    setOpen(true);
    const enabled = filtered.map((option, index) => option.disabled ? -1 : index).filter(index => index >= 0);
    if (!enabled.length) return;
    const position = enabled.indexOf(active);
    setActive(enabled[position < 0 ? direction > 0 ? 0 : enabled.length - 1 : (position + direction + enabled.length) % enabled.length]);
  }
  return <FormField {...{id, label, hint, error}}>
    <div className="ds-combobox" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) close(); }}>
      <div className="ds-combobox-control" data-invalid={!!error} data-disabled={!!disabled}>
        {multiple && selected.map(option => <span className="ds-selection-chip" key={option.value}>
          {option.label}<button type="button" disabled={disabled} aria-label={`Remove ${option.label}`} onClick={() => onChange(value.filter(v => v !== option.value))}>×</button>
        </span>)}
        <input id={id} role="combobox" autoComplete="off" aria-autocomplete="list" aria-expanded={open}
          aria-controls={`${id}-options`} aria-activedescendant={open && active >= 0 ? `${id}-option-${active}` : undefined}
          aria-invalid={error ? true : undefined} aria-describedby={fieldDescription(id, hint, error)} disabled={disabled}
          placeholder={!multiple && selected.length && open ? selected[0].label : placeholder}
          value={open || multiple ? query : selected[0]?.label ?? ''}
          onFocus={() => setOpen(true)} onClick={() => setOpen(true)}
          onChange={event => { setQuery(event.target.value); setOpen(true); setActive(-1); }}
          onKeyDown={event => {
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); move(event.key === 'ArrowDown' ? 1 : -1); }
            if (event.key === 'Enter' && open && active >= 0) { event.preventDefault(); choose(filtered[active]); }
            if (event.key === 'Escape' && open) { event.preventDefault(); close(); }
            if (event.key === 'Tab') close();
          }} />
      </div>
      <ul id={`${id}-options`} role="listbox" aria-label={label} aria-multiselectable={multiple || undefined} hidden={!open} className="ds-options">
        {filtered.map((option, index) => <li key={option.value} id={`${id}-option-${index}`} role="option"
          aria-selected={value.includes(option.value)} aria-disabled={option.disabled || undefined}
          data-active={active === index} className="ds-option" onMouseDown={event => event.preventDefault()}
          onClick={() => choose(option)}>{option.label}{value.includes(option.value) && <span aria-hidden="true">✓</span>}</li>)}
        {!filtered.length && <li className="ds-options-empty" role="presentation">No results found</li>}
      </ul>
      {name && value.map(v => <input key={v} type="hidden" name={multiple ? `${name}[]` : name} value={v} disabled={disabled} />)}
    </div>
  </FormField>;
}
