type Props = { page: number; lastPage: number; href: (page: number) => string };
export function Pagination({ page, lastPage, href }: Props) {
  if (lastPage <= 1) return null;
  const pages = [...new Set([1, page - 1, page, page + 1, lastPage].filter(n => n >= 1 && n <= lastPage))].sort((a,b) => a-b);
  return <nav aria-label="Pagination" className="ds-pagination">
    {page > 1 ? <a className="ds-nav-link" href={href(page - 1)}>Previous</a> : <span className="ds-nav-link opacity-50">Previous</span>}
    {pages.map((n,i) => <span key={n}>{i > 0 && n - pages[i-1] > 1 && <span className="px-1">…</span>}
      <a className="ds-nav-link" aria-current={n === page ? 'page' : undefined} href={href(n)}>{n}</a></span>)}
    {page < lastPage ? <a className="ds-nav-link" href={href(page + 1)}>Next</a> : <span className="ds-nav-link opacity-50">Next</span>}
  </nav>;
}
