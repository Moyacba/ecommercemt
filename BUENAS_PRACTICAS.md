# 📚 Buenas Prácticas del Proyecto

Este documento describe las convenciones y mejores prácticas implementadas en el proyecto ecommerceMT.

---

## 🎯 Principios Fundamentales

### 1. **DRY (Don't Repeat Yourself)**
- Servicio centralizado de API en `src/services/apiService.ts`
- Componentes UI reutilizables en `src/components/ui/`
- Hooks personalizados para lógica compartida

### 2. **Separación de Responsabilidades**
- **Services**: Lógica de comunicación con API
- **Components**: Presentación y UI
- **Hooks**: Lógica reutilizable de React
- **Context**: Estado global compartido
- **Types**: Definiciones TypeScript centralizadas

### 3. **TypeScript First**
- Tipado fuerte en todo el código
- Interfaces bien definidas
- Evitar `any` a toda costa
- Usar tipos genéricos cuando sea apropiado

---

## 📝 Convenciones de Código

### **Nomenclatura**

```typescript
// Componentes: PascalCase
const ProductCard: React.FC<ProductCardProps> = ({ product }) => {...}

// Hooks: camelCase con prefijo 'use'
const useProducts = () => {...}

// Interfaces: PascalCase con sufijo descriptivo
interface Product {...}
interface ProductCardProps {...}

// Servicios: camelCase
const productService = {...}

// Constantes: UPPER_SNAKE_CASE
const API_BASE_URL = "...";

// Variables y funciones: camelCase
const formatPrice = (price: number) => {...}
```

### **Estructura de Archivos**

```typescript
// 1. Imports externos (librerías)
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// 2. Imports internos (código del proyecto)
import { productService } from '../services/apiService';
import { Product } from '../types/product.types';
import Button from '../components/ui/Button';

// 3. Tipos e interfaces locales
interface ComponentProps {
  data: Product[];
}

// 4. Componente
const MyComponent: React.FC<ComponentProps> = ({ data }) => {
  // Estados
  const [loading, setLoading] = useState(false);
  
  // Hooks personalizados
  const navigate = useNavigate();
  
  // Effects
  useEffect(() => {
    // Lógica con cleanup
    return () => {
      // Cleanup
    };
  }, []);
  
  // Handlers
  const handleClick = () => {...};
  
  // Render
  return <div>...</div>;
};

// 5. Export
export default MyComponent;
```

---

## 🔧 Patterns Implementados

### **1. Custom Hooks Pattern**

```typescript
// ✅ CORRECTO - Hook con cleanup
export function useProducts() {
  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        const result = await productService.getAll();
        if (isMounted) setData(result);
      } catch (err) {
        if (isMounted) setError(getErrorMessage(err));
      }
    };

    loadData();

    return () => {
      isMounted = false; // Cleanup
    };
  }, []);

  return { data, loading, error };
}
```

### **2. Service Layer Pattern**

```typescript
// ✅ CORRECTO - Servicio centralizado con tipos
export const productService = {
  async getAll(keyword?: string): Promise<Product[]> {
    const url = keyword 
      ? `${ENV.API_BASE_URL}/api/product?keyword=${encodeURIComponent(keyword)}`
      : `${ENV.API_BASE_URL}/api/product`;
    
    const response = await fetch(url, fetchConfig);
    return handleResponse<Product[]>(response);
  },
  
  async getById(id: string): Promise<Product> {
    const response = await fetch(
      `${ENV.API_BASE_URL}/api/product/${id}`,
      fetchConfig
    );
    return handleResponse<Product>(response);
  },
};
```

### **3. Error Handling Pattern**

```typescript
// ✅ CORRECTO - Manejo robusto de errores
try {
  const data = await productService.getAll();
  setProducts(data);
} catch (error) {
  // Usar helper para extraer mensaje
  const message = getErrorMessage(error);
  setError(message);
  
  // Opcional: logging
  console.error('Error loading products:', error);
}
```

### **4. Environment Variables Pattern**

```typescript
// ✅ CORRECTO - Validación y tipado
const getEnvVar = (key: string, required = true): string => {
  const value = import.meta.env[key];
  
  if (required && !value) {
    throw new Error(`Variable ${key} no está definida`);
  }
  
  return value || '';
};

export const ENV = {
  API_BASE_URL: getEnvVar('VITE_API_BASE_URL'),
  MP_PUBLIC_KEY: getEnvVar('VITE_MP_PUBLIC_KEY', false),
} as const;
```

---

## 🚫 Anti-Patterns a Evitar

### **1. Llamadas fetch directas**

```typescript
// ❌ INCORRECTO
const data = await fetch('http://localhost:3000/api/product');

// ✅ CORRECTO
const data = await productService.getAll();
```

### **2. Tipo `any`**

```typescript
// ❌ INCORRECTO
const [data, setData] = useState<any[]>([]);

// ✅ CORRECTO
const [data, setData] = useState<Product[]>([]);
```

### **3. URLs hardcodeadas**

```typescript
// ❌ INCORRECTO
window.location.href = 'http://localhost:5173/cart';

// ✅ CORRECTO
navigate('/cart');
```

### **4. useEffect sin cleanup**

```typescript
// ❌ INCORRECTO
useEffect(() => {
  fetchData().then(setData);
}, []);

// ✅ CORRECTO
useEffect(() => {
  let isMounted = true;
  
  fetchData().then(result => {
    if (isMounted) setData(result);
  });
  
  return () => {
    isMounted = false;
  };
}, []);
```

### **5. Manejo de errores inconsistente**

```typescript
// ❌ INCORRECTO
catch (error: any) {
  setError(error.message);
}

// ✅ CORRECTO
catch (error) {
  setError(getErrorMessage(error));
}
```

---

## 🎨 Componentes UI

### **Convenciones**

1. **Props Interface**: Definir siempre con sufijo `Props`
2. **Variantes**: Usar `type` o `variant` para diferentes estilos
3. **Children**: Usar `React.ReactNode` para contenido anidado
4. **Eventos**: Prefijo `on` para callbacks

```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  onClick,
  disabled = false,
  children,
  className = '',
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant} ${className}`}
    >
      {children}
    </button>
  );
};
```

---

## 📦 Gestión de Dependencias

### **Instalación**

```bash
# Usar siempre pnpm
pnpm add <paquete>           # Dependencia de producción
pnpm add -D <paquete>        # Dependencia de desarrollo

# Nunca usar npm o yarn en este proyecto
```

### **Actualización**

```bash
# Ver dependencias desactualizadas
pnpm outdated

# Actualizar dependencias
pnpm update

# Actualizar dependencia específica
pnpm update <paquete>
```

---

## 🧪 Testing (Recomendado)

### **Estructura de Tests**

```typescript
// ProductCard.test.tsx
import { render, screen } from '@testing-library/react';
import ProductCard from './ProductCard';

describe('ProductCard', () => {
  const mockProduct = {
    id: '1',
    name: 'Test Product',
    price: 1000,
    // ...
  };

  it('renders product name', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('Test Product')).toBeInTheDocument();
  });
});
```

---

## 🚀 Performance

### **Optimizaciones Implementadas**

1. **Lazy Loading**: Componentes cargados bajo demanda
2. **Code Splitting**: Vendors separados en chunks
3. **Memoization**: Usar `useMemo` y `useCallback` cuando sea necesario
4. **Image Optimization**: Lazy loading de imágenes (pendiente)

### **Métricas a Monitorear**

- **FCP (First Contentful Paint)**: < 1.8s
- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1

---

## 📚 Recursos

- [React Best Practices](https://react.dev/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

---

## ✅ Checklist de PR/Commit

Antes de hacer commit o crear un PR, verifica:

- [ ] Código sin errores TypeScript
- [ ] Sin tipos `any` (salvo casos justificados)
- [ ] useEffect con cleanup cuando corresponda
- [ ] Manejo de errores implementado
- [ ] Componentes optimizados (memoization si es necesario)
- [ ] Variables de entorno validadas
- [ ] Código formateado (Prettier)
- [ ] Tests pasando (cuando estén implementados)

---

Última actualización: 2025-01-30
