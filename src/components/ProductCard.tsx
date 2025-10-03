import React from 'react';
import { Product } from '../types/product.types';
import { Link } from 'react-router-dom';
import Card from './ui/Card';
import { formatPrice } from '../utils/formatters';

// --- Props del Componente ---
interface ProductCardProps {
  product: Product;
}

// --- Componente ProductCard ---
const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const placeholder = '../../assets/placeholderNoImage.webp';

  // Determinar qué precios usar
  const displayPrice = product.promoPrice > 0 ? product.promoPrice : product.salePrice;
  const originalPrice = product.promoPrice > 0 ? product.salePrice : 0; // Solo hay precio original si hay promo

  // Cálculos para el descuento y ahorro
  const discountPercentage = originalPrice > 0 ? Math.round(((originalPrice - displayPrice) / originalPrice) * 100) : 0;
  const savings = originalPrice > 0 ? originalPrice - displayPrice : 0;

  return (
    <Link
      to={`/product/${product.id}`}
      aria-label={`Ver detalles de ${product.name}`}
      title={`Ver detalles de ${product.name}`}
      className="block group h-full no-underline"
    >
      <Card className="flex flex-col h-full">
        {/* Sección de la Imagen con Distintivo de Descuento */}
        <div className="relative">
          <div className="aspect-w-1 aspect-h-1 w-full">
            <img
              src={product.images?.[0] || placeholder}
              alt={product.name}
              className="w-full h-full object-contain object-center mix-blend-multiply p-4"
            />
          </div>
          {discountPercentage > 0 && (
            <div className="absolute top-0 right-0 bg-ecommerce-offer-blue text-white text-xs font-bold px-4 py-2 rounded-bl-lg">
              {discountPercentage}% OFF
            </div>
          )}
        </div>

        {/* Sección de Detalles del Producto */}
        <div className="p-4 flex flex-col flex-grow justify-end">
          <h3 className="text-base font-semibold text-gray-800 line-clamp-2">{product.name}</h3>
          <div className="flex flex-wrap justify-between">
            <div className="mt-2 flex items-baseline gap-2">
              <p className="text-xl font-bold text-gray-900">{formatPrice(displayPrice)}</p>
              {originalPrice > 0 && (
                <p className="text-sm text-gray-500 line-through">{formatPrice(originalPrice)}</p>
              )}
            </div>

            {savings > 0 && (
              <p className="mt-2 text-sm font-medium text-ecommerce-savings-green">Ahorro - {formatPrice(savings)}</p>
            )}

            {/* Indicadores de Stock */}
            <div className="mt-2">
              {product.stock === 0 ? (
                <span className="inline-block px-2 py-1 text-xs font-semibold bg-slate-100 text-red-700 rounded">
                  Sin stock
                </span>
              ) : product.stock <= 2 ? (
                <span className="inline-block px-2 py-1 text-xs font-semibold bg-slate-100 text-orange-700 rounded">
                  ¡Solo quedan {product.stock}!
                </span>
                // ) : product.stock <= 10 ? (
                //   <span className="inline-block px-2 py-1 text-xs font-semibold bg-yellow-100 text-yellow-700 rounded">
                //     Stock limitado
                //   </span>
              ) : null}
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default ProductCard;
