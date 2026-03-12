import { useState, useRef, useEffect } from 'react';
import { useProducts } from './hooks/useProducts';
import type { SortOption } from './types/product';
import Header from './components/Header/Header';
import ProductCard from './components/ProductCard/ProductCard';
import Pagination from './components/Pagination/Pagination';
import Footer from './components/Footer/Footer';
import styles from './App.module.css';

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'popular',    label: 'По популярности' },
  { value: 'price_asc',  label: 'Цена: сначала дешевле' },
  { value: 'price_desc', label: 'Цена: сначала дороже' },
  { value: 'rating',     label: 'По рейтингу' },
  { value: 'name_asc',   label: 'По названию' },
];

export default function App() {
  const {
    products, totalCount, loading, error,
    search, sort, page, totalPages,
    setPage, handleSearch, handleSort,
  } = useProducts();

  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  const currentSortLabel = SORT_OPTIONS.find((o) => o.value === sort)?.label ?? '';

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <>
      <Header search={search} onSearch={handleSearch} />

      <main className={styles.main}>
        <div className={styles.container}>

          {/* Toolbar */}
          <div className={styles.toolbar}>
            <span className={styles.totalCount}>
              {loading ? '...' : `${totalCount} товаров`}
            </span>

            <div className={styles.sortWrapper} ref={sortRef}>
              <button
                className={styles.sortBtn}
                onClick={() => setSortOpen((v) => !v)}
              >
                {/* Sort icon: left=up arrow dark, right=down arrow blue */}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={styles.sortIcon}>
                  {/* Up arrow — dark */}
                  <line x1="4" y1="13" x2="4" y2="3" stroke="#182A42" strokeWidth="1.5" strokeLinecap="round"/>
                  <polyline points="2,5 4,3 6,5" fill="none" stroke="#182A42" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  {/* Down arrow — blue */}
                  <line x1="12" y1="3" x2="12" y2="13" stroke="#43A0FD" strokeWidth="1.5" strokeLinecap="round"/>
                  <polyline points="10,11 12,13 14,11" fill="none" stroke="#43A0FD" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className={styles.sortLabel}>{currentSortLabel}</span>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 3.5L5 6.5L8 3.5" stroke="#182A42" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {sortOpen && (
                <div className={styles.sortDropdown}>
                  {SORT_OPTIONS.map((o) => (
                    <button
                      key={o.value}
                      className={`${styles.sortOption} ${o.value === sort ? styles.sortOptionActive : ''}`}
                      onClick={() => { handleSort(o.value); setSortOpen(false); }}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Error */}
          {error && <div className={styles.message}>Ошибка: {error}</div>}

          {/* Loading skeleton */}
          {loading && (
            <div className={styles.grid}>
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className={styles.skeleton} />
              ))}
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && products.length === 0 && (
            <div className={styles.message}>
              По запросу «{search}» ничего не найдено
            </div>
          )}

          {/* Product grid */}
          {!loading && !error && products.length > 0 && (
            <div className={styles.grid}>
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {!loading && totalPages > 1 && (
            <div className={styles.paginationWrap}>
              <Pagination page={page} totalPages={totalPages} onPage={setPage} />
            </div>
          )}

        </div>
      </main>

      <Footer />
    </>
  );
}
