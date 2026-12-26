import { SelectionControl, type SelectionOption } from './SelectionControl';
type Props = Omit<Parameters<typeof SelectionControl>[0], 'value' | 'onChange' | 'multiple'> & {
  value: string;
  onChange: (value: string) => void;
};
export type { SelectionOption };
export function SearchableSelect({ value, onChange, ...props }: Props) {
  return <SelectionControl {...props} value={value ? [value] : []} onChange={values => onChange(values[0] ?? '')} />;
}
