import React, { useState, useEffect } from 'react';
import Button from '../components/ui/Button';
import { useCart } from '../context/CartContext';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Product } from '../types/product.types';
import { productService, getErrorMessage } from '../services/apiService';
import { formatPrice } from '../utils/formatters';

const ProductDetailPage: React.FC = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const placeholder = '../assets/placeholderNoImage.webp';
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [mainImg, setMainImg] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadProduct = async () => {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await productService.getById(id);
        
        if (isMounted) {
          setProduct(data);
          setMainImg(data.images?.[0] || placeholder);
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

    loadProduct();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return <div className="text-center py-16">Cargando producto...</div>;
  }
  if (error || !product) {
    return <div className="text-center text-red-600 py-16">{error || 'Producto no encontrado'}</div>;
  }

  return (
    <main className="max-w-5xl mx-auto py-8 px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
      <Helmet>
        <title>{product.name} | ecommerceMT</title>
        <meta name="description" content={product.description} />
      </Helmet>
      {/* Galería de imágenes */}
      <section className="flex flex-col items-center">
        <img src={mainImg} alt={product.name} className="rounded-xl w-full max-w-md aspect-square object-cover mb-4 border" />
        <div className="flex gap-2 w-full justify-center">
          {(product.images || []).slice(0, 5).map((img, idx) => (
            <button
              key={product.name + ' miniatura ' + (idx + 1)}
              onClick={() => setMainImg(img)}
              className={`border rounded-lg overflow-hidden w-16 h-16 p-0.5 focus:ring-2 ${mainImg === img ? 'ring-2 ring-core-primary' : ''}`}
              aria-label={`Ver imagen ${idx + 1} de ${product.name}`}
              type="button"
            >
              <img 
        src={img || ('../../assets/placeholderNoImage.webp')} alt={product.name + ' miniatura ' + (idx + 1)} className="object-cover w-full h-full" />
            </button>
          ))}
        </div>
      </section>
      {/* Info del producto */}
      <section className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">{product.name}</h1>
        <div className="text-sm text-core-secondary mb-2">{product.category}</div>
        <div className="flex flex-col gap-2">
          <p className="text-2xl font-bold text-gray-900">{formatPrice(product.salePrice)}</p>
          
          {/* Indicador de Stock */}
          <div className="my-2">
            {product.stock === 0 ? (
              <div className="flex items-center gap-2">
                <span className="inline-block px-3 py-1.5 text-sm font-semibold bg-red-100 text-red-700 rounded-lg">
                  Sin stock disponible
                </span>
              </div>
            ) : product.stock <= 5 ? (
              <div className="flex items-center gap-2">
                <span className="inline-block px-3 py-1.5 text-sm font-semibold bg-orange-100 text-orange-700 rounded-lg">
                  ¡Solo quedan {product.stock} unidades!
                </span>
              </div>
            ) : product.stock <= 10 ? (
              <div className="flex items-center gap-2">
                <span className="inline-block px-3 py-1.5 text-sm font-semibold bg-yellow-100 text-yellow-700 rounded-lg">
                  Stock limitado - {product.stock} disponibles
                </span>
              </div>
            ) : (
              <p className="text-sm text-green-600 font-medium">✓ Disponible - {product.stock} en stock</p>
            )}
          </div>

          <p className="text-gray-700">{product.description}</p>
        </div>
        {/* Botones de acción */}
        <div className="flex flex-col gap-2 mt-4">
          <Button 
            onClick={() => addToCart({
              id: product.id || product.sku,
              name: product.name,
              price: product.promoPrice > 0 ? product.promoPrice : product.salePrice,
              image: product.images?.[0] || placeholder,
              stock: product.stock
            })}
            disabled={product.stock === 0}
          >
            {product.stock === 0 ? 'Sin stock' : 'Agregar al carrito'}
          </Button>
          <Button 
            variant="outline" 
            onClick={() => {
              addToCart({
                id: product.id || product.sku,
                name: product.name,
                price: product.promoPrice > 0 ? product.promoPrice : product.salePrice,
                image: product.images?.[0] || placeholder,
                stock: product.stock
              });
              navigate('/cart');
            }}
            disabled={product.stock === 0}
          >
            {product.stock === 0 ? 'Sin stock' : 'Comprar ahora'}
          </Button>
        </div>
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-2">Detalles del producto</h2>
          <pre className="text-gray-700 whitespace-pre-wrap">{product.description}</pre>
        </div>
      </section>
    </main>
  );
};

export default ProductDetailPage;
