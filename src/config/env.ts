/**
 * Validación y exportación de variables de entorno
 * Lanza errores si faltan variables críticas en tiempo de build
 */

const getEnvVar = (key: string, required = true): string => {
  const value = import.meta.env[key];
  
  if (required && !value) {
    throw new Error(`Variable de entorno requerida ${key} no está definida`);
  }
  
  return value || '';
};

// Variables de entorno validadas
export const ENV = {
  API_BASE_URL: getEnvVar('VITE_API_BASE_URL'),
  MP_PUBLIC_KEY: getEnvVar('VITE_MP_PUBLIC_KEY', false),
  STORE_NAME: getEnvVar('VITE_STORE_NAME', false) || 'Modo Tecno',
  STORE_ADDRESS: getEnvVar('VITE_STORE_ADDRESS', false) || 'Independencia 900, Nueva Córdoba',
  STORE_WHATSAPP: getEnvVar('VITE_STORE_WHATSAPP', false) || '',
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
} as const;

// Validar en desarrollo que las variables críticas estén presentes
if (ENV.isDevelopment) {
  console.info('🔧 Variables de entorno cargadas:', {
    API_BASE_URL: ENV.API_BASE_URL,
    MP_PUBLIC_KEY: ENV.MP_PUBLIC_KEY ? '✓ Configurada' : '✗ No configurada',
  });
}
