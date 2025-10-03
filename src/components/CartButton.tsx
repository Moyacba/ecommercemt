import React from 'react';
import { useCart } from '../context/CartContext';

interface CartButtonProps {
  onClick?: () => void;
  btnRef?: React.Ref<HTMLButtonElement>;
  className?: string;
  ariaLabel?: string;
}

const CartButton: React.FC<CartButtonProps> = ({ onClick, btnRef, className = '', ariaLabel = 'Abrir carrito' }) => {
  const { items } = useCart();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <button
      ref={btnRef}
      className={`relative flex items-center ${className}`}
      aria-label={ariaLabel}
      onClick={onClick}
      type="button"
    >
      <svg className="w-7 h-7 text-gray-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.35 2.7A1 1 0 007 17h10a1 1 0 00.95-.68L19 13M7 13V6h10v7" />
      </svg>
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full px-1.5 py-0.5 font-bold">
          {itemCount}
        </span>
      )}
    </button>
  );
};

export default CartButton;
