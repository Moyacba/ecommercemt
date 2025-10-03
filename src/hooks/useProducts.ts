import { useEffect, useState } from 'react';
import { Product } from '../types/product.types';
import { productService, getErrorMessage } from '../services/apiService';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await productService.getAll();
        
        if (isMounted) {
          setProducts(data.products);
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

    loadProducts();

    // Cleanup function para evitar memory leaks
    return () => {
      isMounted = false;
    };
  }, []);

  return { products, loading, error };
}
