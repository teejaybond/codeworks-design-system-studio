import { Dialog } from './Dialog';
export function Drawer(props: Omit<Parameters<typeof Dialog>[0], 'placement' | 'alert'>) { return <Dialog {...props} placement="right" />; }
