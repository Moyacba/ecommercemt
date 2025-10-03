/**
 * Servicio centralizado para todas las llamadas a la API
 * Proporciona métodos tipados y manejo consistente de errores
 */

import { ENV } from '../config/env';
import { Product } from '../types/product.types';

// Tipos para las respuestas de la API
export interface ApiError {
  message: string;
  status?: number;
  details?: unknown;
}

export interface ProductResponse {
  products: Product[];
  totalCount: number;
}

export interface OrderData {
  buyer: {
    nombre: string;
    email: string;
    telefono: string;
    dni: string;
    direccion: string;
  };
  items: Array<{ id: string; cantidad: number }>;
  metodo_pago: string;
  info_envio: {
    tipo: 'pickup' | 'shipping';
    direccion: string;
    indicaciones: string;
  };
}

export interface OrderResponse {
  orderId: string;
  init_point?: string;
  qr_data?: string;
  estado: string;
}

export interface OrderDetail {
  id: string;
  estado: string;
  total: number;
  buyer?: {
    nombre: string;
    email: string;
    telefono: string;
  };
  items?: Array<{
    product_id: string;
    name: string;
    quantity: number;
    price: number;
  }>;
}

export interface StockValidationResponse {
  valid: boolean;
  errors?: Array<{
    productId: string;
    productName: string;
    requested: number;
    available: number;
  }>;
}

export interface StockBatchResponse {
  products: Array<{
    id: string;
    stock: number;
  }>;
}

// Clase de error personalizada
export class ApiServiceError extends Error {
  constructor(
    message: string,
    public status?: number,
    public details?: unknown
  ) {
    super(message);
    this.name = 'ApiServiceError';
  }
}

/**
 * Función auxiliar para manejar respuestas de fetch
 */
const handleResponse = async <T>(response: Response): Promise<T> => {
  const contentType = response.headers.get('content-type');
  const isJson = contentType?.includes('application/json');

  if (!response.ok) {
    let errorMessage = `Error ${response.status}: ${response.statusText}`;
    let errorDetails: unknown;

    if (isJson) {
      try {
        const errorData = await response.json();
        errorMessage = errorData.error || errorData.message || errorMessage;
        errorDetails = errorData;
      } catch {
        // Si falla el parse, usar mensaje por defecto
      }
    }

    throw new ApiServiceError(errorMessage, response.status, errorDetails);
  }

  if (isJson) {
    return response.json();
  }

  // Si no es JSON, retornar como texto
  return response.text() as T;
};

/**
 * Configuración base para fetch
 */
const fetchConfig: RequestInit = {
  credentials: 'include',
  headers: {
    'Content-Type': 'application/json',
  },
};

// ========================================
// SERVICIOS DE PRODUCTOS
// ========================================

export const productService = {
  /**
   * Obtener todos los productos con filtro opcional
   */
  async getAll(keyword?: string): Promise<ProductResponse> {
    const url = keyword
      ? `${ENV.API_BASE_URL}/api/product?keyword=${encodeURIComponent(keyword)}`
      : `${ENV.API_BASE_URL}/api/product`;

    const response = await fetch(url, fetchConfig);
    return handleResponse<ProductResponse>(response);
  },

  /**
   * Obtener un producto por ID
   */
  async getById(id: string): Promise<Product> {
    const response = await fetch(
      `${ENV.API_BASE_URL}/api/product/${id}`,
      fetchConfig
    );
    return handleResponse<Product>(response);
  },

  /**
   * Buscar productos por palabra clave
   */
  async search(keyword: string): Promise<ProductResponse> {
    return this.getAll(keyword);
  },

  /**
   * Validar stock de múltiples productos
   */
  async validateStock(items: Array<{ id: string; quantity: number }>): Promise<StockValidationResponse> {
    const response = await fetch(`${ENV.API_BASE_URL}/api/product/validate-stock`, {
      ...fetchConfig,
      method: 'POST',
      body: JSON.stringify({ items }),
    });
    return handleResponse<StockValidationResponse>(response);
  },

  /**
   * Obtener stock actualizado de múltiples productos
   */
  async Batch(productIds: string[]): Promise<StockBatchResponse> {
    const response = await fetch(`${ENV.API_BASE_URL}/api/product/stock-batch`, {
      ...fetchConfig,
      method: 'POST',
      body: JSON.stringify({ ids: productIds }),
    });
    return handleResponse<StockBatchResponse>(response);
  },
};

// ========================================
// SERVICIOS DE ÓRDENES
// ========================================

export const orderService = {
  /**
   * Crear una nueva orden
   */
  async create(orderData: OrderData): Promise<OrderResponse> {
    const response = await fetch(`${ENV.API_BASE_URL}/api/order`, {
      ...fetchConfig,
      method: 'POST',
      body: JSON.stringify(orderData),
    });
    return handleResponse<OrderResponse>(response);
  },

  /**
   * Obtener detalles de una orden por ID
   */
  async getById(orderId: string): Promise<OrderDetail> {
    const response = await fetch(
      `${ENV.API_BASE_URL}/api/orders/${orderId}`,
      fetchConfig
    );
    return handleResponse<OrderDetail>(response);
  },
};

// ========================================
// UTILIDADES
// ========================================

/**
 * Helper para manejar errores de forma consistente
 */
export const getErrorMessage = (error: unknown): string => {
  if (error instanceof ApiServiceError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Ocurrió un error inesperado. Por favor, intenta nuevamente.';
};

/**
 * Helper para verificar si un error es de tipo ApiServiceError
 */
export const isApiError = (error: unknown): error is ApiServiceError => {
  return error instanceof ApiServiceError;
};
