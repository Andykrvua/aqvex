import { useState, useEffect, useMemo } from 'react';
import { fetchProducts } from '../api/products';
import type { Product, SortOption } from '../types/product';

const ITEMS_PER_PAGE = 12;

function sortProducts(products: Product[], sort: SortOption): Product[] {
  const sorted = [...products];
  switch (sort) {
    case 'price_asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price_desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'name_asc':
      return sorted.sort((a, b) => a.name.localeCompare(b.name, 'ru-RU'));
    case 'popular':
    default:
      return sorted.sort((a, b) => b.reviews_count - a.reviews_count);
  }
}

export function useProducts() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortOption>('popular');
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchProducts()
      .then((res) => {
        setAllProducts(res.data.products);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Ошибка загрузки');
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return allProducts;
    return allProducts.filter((p) => p.name.toLowerCase().includes(q));
  }, [allProducts, search]);

  const sorted = useMemo(() => sortProducts(filtered, sort), [filtered, sort]);

  const totalPages = Math.ceil(sorted.length / ITEMS_PER_PAGE);

  const paginated = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return sorted.slice(start, start + ITEMS_PER_PAGE);
  }, [sorted, page]);

  function handleSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleSort(value: SortOption) {
    setSort(value);
    setPage(1);
  }

  return {
    products: paginated,
    totalCount: sorted.length,
    loading,
    error,
    search,
    sort,
    page,
    totalPages,
    setPage,
    handleSearch,
    handleSort,
  };
}
