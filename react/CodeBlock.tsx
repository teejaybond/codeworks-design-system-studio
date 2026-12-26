export function CodeBlock({ code, language }: { code: string; language?: string }) {
  return <pre className="ds-code" aria-label={language ? `${language} code` : undefined}><code>{code}</code></pre>;
}
