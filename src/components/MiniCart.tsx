import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { X, Trash } from 'lucide-react';
import { formatPrice } from '../utils/formatters';

const MiniCart: React.FC<{ onClose?: () => void }> = ({ onClose }) => {
  const { items, getTotal, removeFromCart } = useCart();

  return (
    <div className="w-80 max-w-full bg-white shadow-xl rounded-lg p-4 border border-gray-200">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-bold">Tu carrito</h3>
        {onClose && (
          <button
            className="text-gray-400 hover:text-gray-700"
            aria-label="Cerrar"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
      {items.length === 0 ? (
        <p className="text-gray-500 text-center">El carrito está vacío</p>
      ) : (
        <div className="flex flex-col gap-3">
          <ul className="divide-y divide-gray-100 max-h-56 overflow-y-auto">
            {items.map(item => (
              <li key={item.id} className="flex items-center gap-3 py-2">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 object-contain rounded border"
                />
                <div className="flex-1">
                  <p className="font-medium text-sm line-clamp-2">{item.name}</p>
                  <p className="text-xs text-gray-500">x{item.quantity} · {formatPrice(item.price)}</p>
                </div>
                <button
                  className="text-gray-400 hover:text-red-500"
                  aria-label="Eliminar"
                  onClick={() => removeFromCart(item.id)}
                >
                  <Trash className="w-4 h-4 mr-1" />
                </button>
              </li>
            ))}
          </ul>
          <div className="flex justify-between items-center mt-3">
            <span className="font-bold">Total:</span>
            <span className="text-lg font-bold text-blue-600">{formatPrice(getTotal())}</span>
          </div>
          <Link
            to="/cart"
            className="block w-full mt-2 bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 transition font-semibold"
            onClick={onClose}
          >
            Ir al carrito
          </Link>
        </div>
      )}
    </div>
  );
};

export default MiniCart;
