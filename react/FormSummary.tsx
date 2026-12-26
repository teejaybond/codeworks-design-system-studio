type Issue = { field: string; message: string };
export function FormSummary({ issues, title = 'Please review the following fields' }: { issues: Issue[]; title?: string }) {
  if (!issues.length) return null;
  return <div role="alert" className="ds-form-summary"><strong>{title}</strong>
    <ul>{issues.map((issue, index) => <li key={`${issue.field}-${index}`}><a href={`#${issue.field}`}>{issue.message}</a></li>)}</ul>
  </div>;
}
