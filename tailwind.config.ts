import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Roboto', 'Arial', 'sans-serif'],
      },
      colors: {
        // 1. Colores Base / Core
        core: {
          primary: '#008ECC',   // Verde oscuro principal
          secondary: '#F5F5F5', // Gris claro para fondos secundarios
          accent: '#F3EFEA',    // Crema para acentos sutiles
          background: '#F8F7F7',// Fondo general de la app
          backgroundButton: '#F2FAFB',// Fondo general de la app
          text: '#1A202C',      // Color de texto principal
          textSecondary: '#666666',      // Color de texto principal
          border: '#E2E8F0',    // Color para bordes y separadores
        },
        // 2. Colores de Estado / Feedback
        feedback: {
          success: '#004D40', // Verde para éxito
          warning: '#FFAA00', // Amarillo para advertencias
          error: '#D32F2F',   // Rojo para errores
          info: '#42A5F5',    // Azul para información
        },
        // 3. Colores específicos del Ecommerce
        ecommerce: {
          'offer-blue': '#008ECC',
          'savings-green': '#2E7D32',
        },
      },
      fontSize: {
        'h1': ['2.25rem', { lineHeight: '2.5rem', fontWeight: '700' }],
        'h2': ['1.875rem', { lineHeight: '2.25rem', fontWeight: '700' }],
        'h3': ['1.5rem', { lineHeight: '2rem', fontWeight: '600' }],
        'body': ['1rem', { lineHeight: '1.5rem', fontWeight: '400' }],
        'caption': ['0.875rem', { lineHeight: '1.25rem', fontWeight: '400' }],
      },
    },
  },
  plugins: [],
} satisfies Config
;
