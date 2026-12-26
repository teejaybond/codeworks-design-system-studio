import { Dialog } from './Dialog';
export function Modal(props: Omit<Parameters<typeof Dialog>[0], 'placement' | 'alert'>) { return <Dialog {...props} />; }
