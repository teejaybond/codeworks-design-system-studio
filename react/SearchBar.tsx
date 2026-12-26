export function SearchBar({ value, onChange, label = 'Search' }: { value: string; onChange: (value: string) => void; label?: string }) {
  return <input type="search" className="ds-input max-w-sm" aria-label={label} placeholder={label + '…'} value={value} onChange={e => onChange(e.target.value)} />;
}
