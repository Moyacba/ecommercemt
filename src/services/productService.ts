/**
 * @deprecated - Usar productService de apiService.ts en su lugar
 * Este archivo se mantiene por compatibilidad pero se recomienda migrar
 */

import { ProductResponse, productService } from './apiService';

export async function fetchProducts(): Promise<ProductResponse> {
  return productService.getAll();
}
