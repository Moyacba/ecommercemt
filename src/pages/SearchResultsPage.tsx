import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Select from '../components/ui/Select';
import SearchResultsPageSkeleton from './skeletons/SearchResultsPageSkeleton';
import { productService, getErrorMessage } from '../services/apiService';
import { Product } from '../types/product.types';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const sortOptions = [
  { value: '', label: 'Seleccionar' },
  { value: 'asc', label: 'Menor precio' },
  { value: 'desc', label: 'Mayor precio' },
];

const SearchResultsPage: React.FC = () => {
  const query = useQuery();
  const keyword = query.get('q') || '';
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sort, setSort] = useState('');

  useEffect(() => {
    let isMounted = true;

    const searchProducts = async () => {
      if (!keyword) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await productService.search(keyword);

        if (isMounted) {
          setProducts(data.products);
        }
      } catch (err) {
        if (isMounted) {
          setError(getErrorMessage(err));
          setProducts([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    searchProducts();

    return () => {
      isMounted = false;
    };
  }, [keyword]);

  const sortedProducts = React.useMemo(() => {
    if (!sort) return products;
    return [...products].sort((a, b) => {
      if (sort === 'asc') return a.salePrice - b.salePrice;
      if (sort === 'desc') return b.salePrice - a.salePrice;
      return 0;
    });
  }, [products, sort]);

  if (loading) {
    return <SearchResultsPageSkeleton />;
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Resultado de la búsqueda:</h1>
        <Select
          label="Ordenar por:"
          options={sortOptions}
          value={sort}
          onChange={e => setSort(e.target.value)}
        />
      </div>
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      {!error && sortedProducts.length === 0 && !loading && (
        <div className="text-gray-500">No se encontraron productos.</div>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
        {sortedProducts.map(product => (
          <ProductCard key={product.id || product.sku} product={product} />
        ))}
      </div>
    </div>
  );
};

export default SearchResultsPage;
