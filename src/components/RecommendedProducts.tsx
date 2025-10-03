import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types/product.types';
import ProductCard from './ProductCard';
import { ChevronDownIcon } from './ui/icons';
import ProductCardSkeleton from './ui/ProductCardSkeleton';
import { productService, getErrorMessage } from '../services/apiService';

interface RecommendedProductsProps {
  title: string;
  category: string;
  search: string;
}

const RecommendedProducts: React.FC<RecommendedProductsProps> = ({ title, category, search }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await productService.search(search.toLowerCase() ?? '');

        if (isMounted) {
          // Filtrar productos con price > 0 y stock > 0
          const filteredProducts = data.products.filter(
            product => product.salePrice > 0 && product.stock > 0
          );
          setProducts(filteredProducts);
        }
      } catch (err) {
        if (isMounted) {
          setError(getErrorMessage(err));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    // Cleanup para evitar actualizaciones en componente desmontado
    return () => {
      isMounted = false;
    };
  }, [search]);

  return (
    <div className="w-full mx-auto my-8">
      {/* Encabezado y divisor */}
      <div className="border-b border-gray-200 pb-2 mb-4">
        <div className="flex items-end justify-between">
          <div className="relative">
            <h2 className="text-xl md:text-2xl font-semibold text-core-textSecondary">
              {title} <span className="text-core-primary">{category}</span>
            </h2>
            <div className="absolute -bottom-2.5 left-0 w-2/5 h-0.5 bg-core-primary" />
          </div>
          <Link
            to={`/search?q=${encodeURIComponent(search)}`}
            className="flex items-center text-sm font-medium text-core-primary hover:underline flex-shrink-0"
          >
            Ver todos
            <ChevronDownIcon className="w-4 h-4 ml-1 -rotate-90" />
          </Link>
        </div>
      </div>

      {/* Listado de productos o esqueletos de carga */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
        {loading ? (
          Array.from({ length: 5 }).map((_, index) => <ProductCardSkeleton key={index} />)
        ) : error ? (
          <p className="col-span-full text-center text-red-500">{error}</p>
        ) : products ? (
          products.slice(0, 5).map(product => (
            <ProductCard key={product.id || product.sku} product={product} />
          ))
        ) : (
          <p className="col-span-full text-center text-red-500">No se encontraron productos</p>
        )}
      </div>
    </div>
  );
};

export default RecommendedProducts;
