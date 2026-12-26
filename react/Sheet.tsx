import { Dialog } from './Dialog';
export function Sheet(props: Omit<Parameters<typeof Dialog>[0], 'placement' | 'alert'>) { return <Dialog {...props} placement="bottom" />; }
