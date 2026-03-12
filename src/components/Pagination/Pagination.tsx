import styles from './Pagination.module.css';

interface PaginationProps {
  page: number;
  totalPages: number;
  onPage: (page: number) => void;
}

export default function Pagination({ page, totalPages, onPage }: PaginationProps) {
  if (totalPages <= 1) return null;

  function getPages(): (number | '...')[] {
    if (totalPages <= 6) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages: (number | '...')[] = [];
    if (page <= 3) {
      pages.push(1, 2, 3, 4, '...', totalPages);
    } else if (page >= totalPages - 2) {
      pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(1, '...', page - 1, page, page + 1, '...', totalPages);
    }
    return pages;
  }

  return (
    <nav className={styles.pagination}>
      {/* Left arrow ← */}
      <button
        className={`${styles.arrow} ${page === 1 ? styles.arrowDisabled : ''}`}
        onClick={() => onPage(page - 1)}
        disabled={page === 1}
      >
        <svg width="24" height="12" viewBox="0 0 24 12" fill="none">
          <path d="M23 6H1M1 6L6 1M1 6L6 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {getPages().map((p, i) =>
        p === '...' ? (
          <span key={`dots-${i}`} className={styles.dots}>…</span>
        ) : (
          <button
            key={p}
            className={`${styles.pageBtn} ${p === page ? styles.pageBtnActive : ''}`}
            onClick={() => onPage(p)}
          >
            {p}
          </button>
        )
      )}

      {/* Right arrow → */}
      <button
        className={`${styles.arrow} ${page === totalPages ? styles.arrowDisabled : ''}`}
        onClick={() => onPage(page + 1)}
        disabled={page === totalPages}
      >
        <svg width="24" height="12" viewBox="0 0 24 12" fill="none">
          <path d="M1 6H23M23 6L18 1M23 6L18 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </nav>
  );
}
