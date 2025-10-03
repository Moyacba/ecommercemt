import React, { useState, useCallback } from 'react';

interface ProductSearchProps {
  onResults?: (results: any[]) => void;
  placeholder?: string;
}

const fetchProducts = async (keyword: string) => {
  if (!keyword) return [];
  const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/product?keyword=${encodeURIComponent(keyword)}`, {
    credentials: 'include',
  });
  if (!res.ok) return [];
  return res.json();
};

const debounce = (fn: (...args: any[]) => void, delay: number) => {
  let timeout: NodeJS.Timeout;
  return (...args: any[]) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
};

import { useNavigate } from 'react-router-dom';
import { SearchIcon, ListIcon } from './ui/icons';

const ProductSearch: React.FC<ProductSearchProps> = ({ onResults, placeholder = 'Buscar producto...' }) => {
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && value.trim() !== '') {
      navigate(`/search?q=${encodeURIComponent(value.trim())}`);
    }
  };

  return (
    <div className="relative w-full">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <SearchIcon className="h-5 w-5 text-core-primary" />
      </div>
      <input
        type="text"
        className="w-full bg-core-backgroundButton placeholder-gray-600 border-transparent rounded-lg py-2 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-core-primary focus:border-transparent"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        aria-label="Buscar productos"
      />
      <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
        <ListIcon className="h-5 w-5 text-core-primary" />
      </div>
    </div>
  );
};

export default ProductSearch;
