import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
type Tone = 'info' | 'success' | 'warning' | 'error';
type Notice = { id: number; message: string; tone: Tone };
const ToastContext = createContext<((message: string, tone?: Tone) => void) | null>(null);
export function useToast() {
  const notify = useContext(ToastContext);
  if (!notify) throw new Error('Wrap the application in ToastProvider.');
  return notify;
}
export function ToastProvider({ children }: { children: ReactNode }) {
  const [notices, setNotices] = useState<Notice[]>([]);
  const counter = useRef(0);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());
  function dismiss(id: number) {
    clearTimeout(timers.current.get(id)); timers.current.delete(id);
    setNotices(items => items.filter(item => item.id !== id));
  }
  function notify(message: string, tone: Tone = 'info') {
    const id = ++counter.current;
    setNotices(items => [...items, {id, message, tone}]);
    timers.current.set(id, setTimeout(() => dismiss(id), 6000));
  }
  useEffect(() => {
    const active = timers.current;
    return () => { active.forEach(clearTimeout); active.clear(); };
  }, []);
  return <ToastContext.Provider value={notify}>{children}<div className="ds-toast-stack">
    {notices.map(n => <div key={n.id} className={'ds-toast ds-toast-' + n.tone} role={n.tone === 'error' ? 'alert' : 'status'}>
      <span>{n.message}</span><button type="button" aria-label="Dismiss notification" onClick={() => dismiss(n.id)}>×</button>
    </div>)}</div></ToastContext.Provider>;
}
