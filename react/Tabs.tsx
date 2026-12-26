import type { ReactNode } from 'react';
type Tab = { id: string; label: string; content: ReactNode; disabled?: boolean };
type Props = { id: string; tabs: Tab[]; value: string; onChange: (id: string) => void; vertical?: boolean };
export function Tabs({ id, tabs, value, onChange, vertical = false }: Props) {
  function move(key: string) {
    const enabled = tabs.filter(t => !t.disabled);
    if (!enabled.length) return;
    const i = enabled.findIndex(t => t.id === value);
    const next = key === 'Home' ? enabled[0] : key === 'End' ? enabled[enabled.length - 1] :
      enabled[(Math.max(0, i) + (key === 'ArrowRight' || key === 'ArrowDown' ? 1 : -1) + enabled.length) % enabled.length];
    onChange(next.id); document.getElementById(`${id}-tab-${next.id}`)?.focus();
  }
  return <div><div role="tablist" aria-label="Sections" aria-orientation={vertical ? 'vertical' : 'horizontal'} className={`ds-tabs ${vertical ? 'flex-col' : ''}`}>
    {tabs.map(tab => <button key={tab.id} id={`${id}-tab-${tab.id}`} type="button" role="tab" aria-selected={value === tab.id}
      aria-controls={`${id}-panel-${tab.id}`} tabIndex={value === tab.id ? 0 : -1} disabled={tab.disabled} className="ds-tab"
      onClick={() => onChange(tab.id)} onKeyDown={e => {
        if (['Home','End', ...(vertical ? ['ArrowUp','ArrowDown'] : ['ArrowLeft','ArrowRight'])].includes(e.key)) { e.preventDefault(); move(e.key); }
      }}>{tab.label}</button>)}
  </div>{tabs.map(tab => <div key={tab.id} role="tabpanel" id={`${id}-panel-${tab.id}`} aria-labelledby={`${id}-tab-${tab.id}`} hidden={value !== tab.id} tabIndex={0} className="mt-4">{tab.content}</div>)}</div>;
}
