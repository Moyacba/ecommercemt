import React, { useRef, useState, useEffect } from 'react';
import ProductSearch from './ProductSearch';
import { Link } from 'react-router-dom';
import MiniCart from './MiniCart';
import CategorySelect from './ui/CategorySelect';
import { MenuIcon, CartIcon } from './ui/icons';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const [miniCartOpen, setMiniCartOpen] = useState(false);
  const cartBtnRef = useRef<HTMLButtonElement>(null);
  const miniCartRef = useRef<HTMLDivElement>(null);
  const { items } = useCart();

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  // Dummy data for categories
  const categories = [
    'Categorías',
    'Cargadores',
    'Auriculares',
    'Computación',
    'Consolas',
    'Celulares',
    'Soportes',
    'Accesorios',
  ];

  // Close minicart on outside click
  useEffect(() => {
    if (!miniCartOpen) return;
    function handleClick(e: MouseEvent) {
      if (
        miniCartRef.current &&
        !miniCartRef.current.contains(e.target as Node) &&
        cartBtnRef.current &&
        !cartBtnRef.current.contains(e.target as Node)
      ) {
        setMiniCartOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [miniCartOpen]);

  return (
    <header className="bg-white w-full z-30 sticky top-0 shadow-sm">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Top Nav */}
        <div className="flex flex-col gap-2 md:grid md:grid-cols-4 md:items-center border-b border-gray-200 py-2 md:py-2">
          {/* Logo a la izquierda */}
          <div className='flex items-center justify-between'>
            <div className="flex items-center gap-4 md:justify-start">
              <button className="p-2 rounded-md hover:bg-gray-100 md:hidden">
                <MenuIcon className="h-6 w-6 text-core-primary" />
              </button>
              <Link to="/" className="text-2xl font-bold text-core-primary no-underline">
                <svg className='h-12 w-32 md:w-40 fill-core-primary' viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg">
                  <use href="/logoMT.svg" />
                </svg>
              </Link>
            </div>
            {/* Carrito */}
            <button
              ref={cartBtnRef}
              onClick={() => setMiniCartOpen((v) => !v)}
              className="flex items-center gap-2 p-2 rounded-md md:hidden hover:bg-gray-100 relative"
            >
              <CartIcon className="h-6 w-6 text-core-primary" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow">
                  {cartCount}
                </span>
              )}
              <span className="hidden md:inline text-sm font-medium text-core-primary">Carrito</span>
            </button>
          </div>


          {/* Buscador centrado y expandido */}
          <div className="w-full md:col-span-2">
            <ProductSearch />
          </div>

          {/* Carrito a la derecha */}
          <div className="flex items-center justify-end">
            <button
              ref={cartBtnRef}
              onClick={() => setMiniCartOpen((v) => !v)}
              className="flex items-center gap-2 p-2 rounded-md hidden md:flex hover:bg-gray-100 relative"
            >
              <CartIcon className="h-6 w-6 text-core-primary" />
              {cartCount > 0 && (
                <span className="absolute -top-1 right-12 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow">
                  {cartCount}
                </span>
              )}
              <span className="hidden md:inline text-sm font-medium text-core-textSecondary">Carrito</span>
            </button>
            {/* Dropdown MiniCart */}
            {miniCartOpen && (
              <div
                ref={miniCartRef}
                className="absolute right-0 top-16 z-50"
                style={{ minWidth: 320 }}
              >
                <MiniCart onClose={() => setMiniCartOpen(false)} />
              </div>
            )}
          </div>
        </div>

        {/* Category Nav */}
        <div className="h-12 my-2 flex items-center">
          <CategorySelect categories={categories} />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
