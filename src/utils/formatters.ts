/**
 * Utilidades para formateo de datos
 * Centraliza el formateo de precios, fechas, etc. para mantener consistencia
 */

/**
 * Formatea un número como precio en pesos argentinos
 * Formato: $20.000 / $7.500 / $112.000
 * 
 * @param price - Precio a formatear
 * @returns String formateado con símbolo $ y separador de miles con punto
 * 
 * @example
 * formatPrice(20000) // "$20.000"
 * formatPrice(7500) // "$7.500"
 * formatPrice(112000) // "$112.000"
 */
export const formatPrice = (price: number): string => {
  return `$${price.toLocaleString('es-AR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
};

/**
 * Formatea un número como moneda ARS completa
 * Formato: ARS $20.000
 * 
 * @param amount - Cantidad a formatear
 * @returns String formateado con código de moneda
 */
export const formatCurrency = (amount: number): string => {
  return `ARS ${formatPrice(amount)}`;
};

/**
 * Formatea una fecha en formato español
 * 
 * @param date - Fecha a formatear (Date, string o timestamp)
 * @returns String formateado en español
 */
export const formatDate = (date: Date | string | number): string => {
  const dateObj = typeof date === 'string' || typeof date === 'number' 
    ? new Date(date) 
    : date;
    
  return dateObj.toLocaleDateString('es-AR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Formatea una fecha en formato corto
 * 
 * @param date - Fecha a formatear
 * @returns String formateado (DD/MM/YYYY)
 */
export const formatDateShort = (date: Date | string | number): string => {
  const dateObj = typeof date === 'string' || typeof date === 'number' 
    ? new Date(date) 
    : date;
    
  return dateObj.toLocaleDateString('es-AR');
};
