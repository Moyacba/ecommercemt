# 🛒 EcommerceMT - Frontend

E-commerce moderno desarrollado con React 18, TypeScript, Vite y Tailwind CSS.

## 🚀 Inicio Rápido

### **Requisitos Previos**
- Node.js 18+ 
- pnpm 9.x (recomendado)

### **Instalación**

```bash
# 1. Instalar dependencias
pnpm install

# 2. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus valores reales

# 3. Iniciar servidor de desarrollo
pnpm dev
```

La aplicación estará disponible en `http://localhost:5173`

---

## 📁 Estructura del Proyecto

```
ecommerceMT/
├── src/
│   ├── components/        # Componentes reutilizables
│   │   ├── ui/           # Sistema de diseño (Button, Card, Input)
│   │   └── ...           # Componentes de negocio
│   ├── pages/            # Páginas/Rutas principales
│   ├── services/         # Servicios de API centralizados
│   │   └── apiService.ts # Servicio principal de API
│   ├── config/           # Configuración de la app
│   │   └── env.ts        # Variables de entorno validadas
│   ├── context/          # React Context (Cart, etc.)
│   ├── hooks/            # Custom hooks
│   ├── types/            # Definiciones TypeScript
│   └── App.tsx           # Componente raíz
├── .env.example          # Template de variables de entorno
├── .gitignore            # Archivos ignorados por git
├── MEJORAS.md            # Documentación de mejoras aplicadas
└── package.json
```

---

## 🔧 Variables de Entorno

Crea un archivo `.env` basado en `.env.example`:

```env
# Backend API (requerido)
VITE_API_BASE_URL="http://localhost:3000"

# Mercado Pago (opcional)
VITE_MP_PUBLIC_KEY="TU_CLAVE_PUBLICA"

# Información de la tienda
VITE_STORE_NAME="Modo Tecno"
VITE_STORE_ADDRESS="Independencia 900, Nueva Córdoba"
VITE_STORE_WHATSAPP="3511234567"
```

---

## 🛠️ Comandos Disponibles

```bash
# Desarrollo
pnpm dev              # Servidor de desarrollo (puerto 5173)
pnpm build            # Build para producción
pnpm preview          # Preview del build de producción
```

---

## ✨ Características

- ✅ **TypeScript** - Tipado fuerte en todo el código
- ✅ **Lazy Loading** - Code splitting para mejor rendimiento
- ✅ **API Centralizada** - Servicio único para todas las llamadas HTTP
- ✅ **Manejo de Errores** - Sistema robusto de error handling
- ✅ **Variables de Entorno** - Validación automática en build time
- ✅ **Cart Management** - Carrito con localStorage
- ✅ **Responsive Design** - Mobile-first con Tailwind CSS
- ✅ **SEO Ready** - React Helmet para meta tags
- ✅ **Mercado Pago** - Integración de pagos
- ✅ **QR Payments** - Soporte para pagos con QR
- ✅ **Stock en Tiempo Real** - Validación automática y polling cada 30s
- ✅ **Indicadores Visuales** - Badges de stock bajo/agotado
- ✅ **Validación Pre-Checkout** - Verifica disponibilidad antes de procesar

---

## 📦 Tecnologías

- **React 18** - Framework UI
- **TypeScript** - Superset de JavaScript
- **Vite** - Build tool ultrarrápido
- **Tailwind CSS** - Framework CSS utility-first
- **React Router DOM** - Navegación SPA
- **Lucide React** - Iconografía moderna
- **React Helmet Async** - Gestión de meta tags

---

## 🔗 Integración con Backend

Este frontend se integra con el backend `bkndMtWeb`. Asegúrate de:

1. Backend corriendo en `http://localhost:3000` (o la URL configurada)
2. CORS habilitado en el backend para `http://localhost:5173`
3. Endpoints disponibles:
   - `GET /api/product` - Listar productos
   - `GET /api/product/:id` - Detalle de producto
   - `POST /api/order` - Crear orden
   - `GET /api/orders/:id` - Consultar orden
   - `POST /api/product/validate-stock` - **[NUEVO]** Validar stock de múltiples productos
   - `POST /api/product/stock-batch` - **[NUEVO]** Obtener stock de múltiples productos

**⚠️ IMPORTANTE:** Los endpoints de stock son requeridos para el funcionamiento del sistema de stock en tiempo real. Ver [STOCK_REALTIME_ENDPOINTS.md](./STOCK_REALTIME_ENDPOINTS.md) para detalles de implementación.

---

## 📚 Documentación Adicional

- **Mejoras Aplicadas:** Ver [MEJORAS.md](./MEJORAS.md)
- **Servicio de API:** Ver `src/services/apiService.ts`
- **Configuración Env:** Ver `src/config/env.ts`

---

## 🚀 Despliegue

### **Netlify / Vercel**
```bash
# Build command
pnpm build

# Output directory
dist

# Environment variables
VITE_API_BASE_URL=https://tu-backend.com
VITE_MP_PUBLIC_KEY=tu_clave_produccion
```

### **Build Manual**
```bash
pnpm build
# Los archivos estarán en ./dist
```

---

## 👥 Equipo

Desarrollado con ❤️ por el equipo de Modo Tecno

## 📄 Licencia

Privado - Todos los derechos reservados
