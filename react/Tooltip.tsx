import { cloneElement, useId, type ReactElement } from 'react';
export function Tooltip({ text, children }: { text: string; children: ReactElement<{ 'aria-describedby'?: string }> }) {
  const id = useId();
  return <span className="ds-tooltip-wrap">
    {cloneElement(children, { 'aria-describedby': [children.props['aria-describedby'], id].filter(Boolean).join(' ') })}
    <span role="tooltip" id={id} className="ds-tooltip">{text}</span>
  </span>;
}
