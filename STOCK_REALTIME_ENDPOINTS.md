# 📦 Endpoints Requeridos para Stock en Tiempo Real

El ecommerce ahora implementa un sistema de **stock en tiempo real** que requiere los siguientes endpoints en el backend.

---

## 🔧 Endpoints Necesarios

### **1. Validar Stock de Múltiples Productos**

**Endpoint:** `POST /api/product/validate-stock`

**Descripción:** Valida si hay stock suficiente para múltiples productos con sus cantidades solicitadas.

**Request Body:**
```json
{
  "items": [
    {
      "id": "producto-id-1",
      "quantity": 2
    },
    {
      "id": "producto-id-2",
      "quantity": 5
    }
  ]
}
```

**Response (Éxito - Stock suficiente):**
```json
{
  "valid": true
}
```

**Response (Error - Stock insuficiente):**
```json
{
  "valid": false,
  "errors": [
    {
      "productId": "producto-id-1",
      "productName": "Auriculares Haylou X1",
      "requested": 5,
      "available": 3
    }
  ]
}
```

**HTTP Status Codes:**
- `200 OK` - Validación completada (revisar el campo `valid` en la respuesta)
- `400 Bad Request` - Datos inválidos en el request

---

### **2. Obtener Stock de Múltiples Productos (Batch)**

**Endpoint:** `POST /api/product/stock-batch`

**Descripción:** Obtiene el stock actual de múltiples productos en una sola petición (para polling eficiente).

**Request Body:**
```json
{
  "ids": ["producto-id-1", "producto-id-2", "producto-id-3"]
}
```

**Response:**
```json
{
  "products": [
    {
      "id": "producto-id-1",
      "stock": 15
    },
    {
      "id": "producto-id-2",
      "stock": 0
    },
    {
      "id": "producto-id-3",
      "stock": 8
    }
  ]
}
```

**HTTP Status Codes:**
- `200 OK` - Stock obtenido exitosamente
- `400 Bad Request` - IDs inválidos o vacíos
- `404 Not Found` - Uno o más productos no existen

---

## 🔄 Implementación en el Backend

### **Ejemplo con Express + Prisma (productController.js)**

```javascript
// POST /api/product/validate-stock
const validateStock = async (req, res) => {
  try {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ 
        error: 'Se requiere un array de items con id y quantity' 
      });
    }

    const errors = [];

    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: item.id },
        select: { id: true, name: true, stock: true }
      });

      if (!product) {
        errors.push({
          productId: item.id,
          productName: 'Producto no encontrado',
          requested: item.quantity,
          available: 0
        });
        continue;
      }

      if (product.stock < item.quantity) {
        errors.push({
          productId: product.id,
          productName: product.name,
          requested: item.quantity,
          available: product.stock
        });
      }
    }

    return res.json({
      valid: errors.length === 0,
      errors: errors.length > 0 ? errors : undefined
    });

  } catch (error) {
    console.error('Error validando stock:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
};

// POST /api/product/stock-batch
const getStockBatch = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ 
        error: 'Se requiere un array de IDs de productos' 
      });
    }

    const products = await prisma.product.findMany({
      where: { id: { in: ids } },
      select: { id: true, stock: true }
    });

    return res.json({ products });

  } catch (error) {
    console.error('Error obteniendo stock:', error);
    return res.status(500).json({ error: 'Error interno del servidor' });
  }
};

module.exports = {
  // ... otros métodos
  validateStock,
  getStockBatch,
};
```

### **Actualizar rutas (productRoutes.js)**

```javascript
const express = require('express');
const router = express.Router();
const { 
  getAllProducts, 
  getProductById,
  validateStock,    // NUEVO
  getStockBatch     // NUEVO
} = require('../controllers/productController');

// Rutas existentes
router.get('/', getAllProducts);
router.get('/:id', getProductById);

// NUEVAS RUTAS para stock en tiempo real
router.post('/validate-stock', validateStock);
router.post('/stock-batch', getStockBatch);

module.exports = router;
```

---

## 🎯 Funcionalidades Implementadas en el Frontend

1. **Indicadores Visuales de Stock:**
   - Badge rojo: "Sin stock"
   - Badge naranja: "¡Solo quedan X!"
   - Badge amarillo: "Stock limitado"
   - Texto verde: Stock disponible

2. **Validación Pre-Checkout:**
   - Verifica stock antes de procesar orden
   - Bloquea botón "Finalizar Compra" si hay problemas
   - Muestra alertas específicas por producto

3. **Polling Automático:**
   - Revalida stock cada 30 segundos en CartPage
   - Actualiza alertas automáticamente
   - Indicador visual durante validación

4. **Botones Deshabilitados:**
   - ProductDetailPage deshabilita botones si stock = 0
   - CartPage deshabilita checkout si hay stock insuficiente

---

## 📋 Checklist de Implementación Backend

- [ ] Crear endpoint `POST /api/product/validate-stock`
- [ ] Crear endpoint `POST /api/product/stock-batch`
- [ ] Agregar validaciones de datos de entrada
- [ ] Manejar productos no encontrados
- [ ] Probar respuestas con stock suficiente
- [ ] Probar respuestas con stock insuficiente
- [ ] Probar con productos inexistentes
- [ ] Actualizar README del backend con nuevos endpoints

---

## 🧪 Testing Manual

### **Validar Stock:**
```bash
curl -X POST http://localhost:3000/api/product/validate-stock \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {"id": "producto-123", "quantity": 2}
    ]
  }'
```

### **Obtener Stock Batch:**
```bash
curl -X POST http://localhost:3000/api/product/stock-batch \
  -H "Content-Type: application/json" \
  -d '{
    "ids": ["producto-123", "producto-456"]
  }'
```

---

## 🚀 Próximas Mejoras Sugeridas

1. **WebSockets:** Notificaciones en tiempo real de cambios de stock
2. **Reserva Temporal:** Reservar stock por 15 minutos durante checkout
3. **Cache Redis:** Cachear stock para reducir carga en DB
4. **Analytics:** Tracking de productos sin stock más solicitados
5. **Notificaciones Push:** Avisar cuando productos vuelvan a tener stock

---

**Fecha de creación:** 2025-10-01  
**Versión del Frontend:** Compatible con ecommerceMT v0.1.0
