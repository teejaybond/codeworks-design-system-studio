type Step = { id: string; label: string };
export function Stepper({ steps, current }: { steps: Step[]; current: string }) {
  return <ol className="ds-stepper" aria-label="Progress">{steps.map((step, i) => <li key={step.id} className="ds-step" aria-current={step.id === current ? 'step' : undefined}>
    <span className="ds-step-number">{i + 1}</span>{step.label}
  </li>)}</ol>;
}
