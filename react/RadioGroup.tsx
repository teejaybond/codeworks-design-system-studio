type Option = { value: string; label: string; disabled?: boolean };
type Props = { name: string; label: string; options: Option[]; value?: string; onChange?: (value: string) => void; disabled?: boolean };
export function RadioGroup({ name, label, options, value, onChange, disabled }: Props) {
  return <fieldset disabled={disabled} className="ds-field">
    <legend className="ds-field-label mb-2">{label}</legend>
    {options.map(option => <label key={option.value} className="ds-choice">
      <input type="radio" className="ds-radio" name={name} value={option.value} checked={value === undefined ? undefined : value === option.value} disabled={option.disabled} onChange={() => onChange?.(option.value)} />
      {option.label}
    </label>)}
  </fieldset>;
}
