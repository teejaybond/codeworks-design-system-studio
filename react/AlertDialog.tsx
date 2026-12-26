import { Dialog } from './Dialog';
import { Button } from './Button';
export function AlertDialog({ open, onCancel, onConfirm, title, description, confirmLabel = 'Confirm' }: {
  open: boolean; onCancel: () => void; onConfirm: () => void; title: string; description: string; confirmLabel?: string;
}) {
  return <Dialog open={open} onClose={onCancel} title={title} description={description} alert footer={<>
    <Button variant="secondary" autoFocus onClick={onCancel}>Cancel</Button>
    <Button variant="danger" onClick={onConfirm}>{confirmLabel}</Button>
  </>}><span /></Dialog>;
}
