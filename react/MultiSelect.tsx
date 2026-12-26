import { SelectionControl } from './SelectionControl';
type Props = Omit<Parameters<typeof SelectionControl>[0], 'multiple'>;
export function MultiSelect(props: Props) {
  return <SelectionControl {...props} multiple />;
}
