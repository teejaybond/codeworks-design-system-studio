export function ProgressBar({ value, label }: { value: number; label: string }) {
  const percent = Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0));
  return <div className="ds-feedback-progress"><div className="ds-feedback-label"><span>{label}</span><span>{Math.round(percent)}%</span></div>
    <div className="ds-progress-track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}><div style={{width: percent + '%'}} /></div>
  </div>;
}
