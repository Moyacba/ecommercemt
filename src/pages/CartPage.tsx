import React, { useState, useEffect, useCallback } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Alert from '../components/ui/Alert';
import { orderService, productService, getErrorMessage, type OrderData, type StockValidationResponse } from '../services/apiService';
import { formatPrice } from '../utils/formatters';

const CartPage: React.FC = () => {
  const { items, getTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'shipping'>('pickup');
  const [paymentMethod, setPaymentMethod] = useState<'store' | 'mercado_pago' | 'qr'>('store');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    dni: '',
    address: '',
    extra_info: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  
  // Estados para validación de stock
  const [stockValidation, setStockValidation] = useState<StockValidationResponse | null>(null);
  const [stockAlerts, setStockAlerts] = useState<Array<{
    id: string;
    message: string;
    type: 'warning' | 'error';
  }>>([]);
  const [isValidatingStock, setIsValidatingStock] = useState(false);

  // Validaciones
  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    // Nombre
    if (!formData.name.trim()) newErrors.name = 'El nombre es obligatorio';
    else if (formData.name.trim().length < 3) newErrors.name = 'Debe tener al menos 3 caracteres';
    // Email
    if (!formData.email.trim()) newErrors.email = 'El email es obligatorio';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Email inválido';
    // WhatsApp
    if (!formData.whatsapp.trim()) newErrors.whatsapp = 'El WhatsApp es obligatorio';
    else if (!/^\d{10,13}$/.test(formData.whatsapp.replace(/\D/g, ''))) newErrors.whatsapp = 'Debe ser un número válido (10-13 dígitos)';
    // DNI
    if (!formData.dni.trim()) newErrors.dni = 'El DNI es obligatorio';
    else if (!/^\d{7,8}$/.test(formData.dni)) newErrors.dni = 'Debe ser un DNI válido (7-8 dígitos)';
    // Dirección (si corresponde)
    if (deliveryMethod === 'shipping') {
      if (!formData.address.trim()) newErrors.address = 'El domicilio es obligatorio';
      else if (formData.address.trim().length < 6) newErrors.address = 'Debe tener al menos 6 caracteres';
    }
    return newErrors;
  };

  // Función para validar stock en tiempo real
  const validateStockAvailability = useCallback(async () => {
    if (items.length === 0) return;

    setIsValidatingStock(true);
    try {
      const validation = await productService.validateStock(
        items.map(item => ({ id: item.id, quantity: item.quantity }))
      );
      
      setStockValidation(validation);

      // Generar alertas si hay problemas de stock
      if (!validation.valid && validation.errors) {
        const alerts = validation.errors.map(error => ({
          id: error.productId,
          message: `${error.productName}: Solo hay ${error.available} disponibles (solicitaste ${error.requested})`,
          type: 'error' as const,
        }));
        setStockAlerts(alerts);
      } else {
        setStockAlerts([]);
      }
    } catch (error) {
      console.error('Error validando stock:', error);
    } finally {
      setIsValidatingStock(false);
    }
  }, [items]);

  // Polling de stock cada 30 segundos
  useEffect(() => {
    if (items.length === 0) return;

    // Validar inmediatamente al montar
    validateStockAvailability();

    // Configurar polling
    const interval = setInterval(() => {
      validateStockAvailability();
    }, 30000); // 30 segundos

    return () => clearInterval(interval);
  }, [items, validateStockAvailability]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => {
      const copy: { [key: string]: string } = { ...prev };
      delete copy[name];
      return copy;
    }); // Limpia error al editar
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Validar stock antes de procesar
    await validateStockAvailability();
    
    if (stockValidation && !stockValidation.valid) {
      setServerError('Algunos productos no tienen stock suficiente. Por favor, ajusta las cantidades.');
      return;
    }

    setIsLoading(true);
    setServerError(null);

    const orderData: OrderData = {
      buyer: {
        nombre: formData.name,
        email: formData.email,
        telefono: formData.whatsapp,
        dni: formData.dni,
        direccion: formData.address,
      },
      items: items.map(item => ({ id: item.id, cantidad: item.quantity })),
      metodo_pago: paymentMethod === 'store' ? 'cash' : paymentMethod === 'qr' ? 'qr' : 'mercadopago',
      info_envio: {
        tipo: deliveryMethod,
        direccion: formData.address,
        indicaciones: formData.extra_info,
      },
    };

    try {
      const result = await orderService.create(orderData);

      // Limpiar carrito
      clearCart();

      // Redirigir según método de pago
      if (result.init_point) {
        window.location.href = result.init_point; // Redirige a Mercado Pago
      } else if (result.qr_data) {
        navigate(`/qr-payment/${result.orderId}`, { state: { qrData: result.qr_data } });
      } else {
        navigate(`/order-confirmation/${result.orderId}`);
      }
    } catch (error) {
      setServerError(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  const total = getTotal();

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold mb-4">Tu carrito está vacío</h2>
        <p className="text-gray-500 mb-6">Parece que todavía no has añadido nada. ¡Explora nuestros productos!</p>
        <Link to="/">
          <Button>Ir a la tienda</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold mb-8">Finalizar Compra</h1>

      {/* Alertas de Stock */}
      {stockAlerts.length > 0 && (
        <div className="mb-6 space-y-3">
          {stockAlerts.map((alert) => (
            <Alert
              key={alert.id}
              type={alert.type}
              message={alert.message}
              onClose={() => setStockAlerts(prev => prev.filter(a => a.id !== alert.id))}
            />
          ))}
        </div>
      )}

      {/* Indicador de validación en progreso */}
      {isValidatingStock && (
        <div className="mb-4 text-sm text-gray-600 flex items-center gap-2">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
          Verificando disponibilidad de stock...
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Columna Izquierda: Formularios */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Datos de Contacto */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Datos del contacto</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Input label="Nombre y Apellido" name="name" value={formData.name} onChange={handleInputChange} className={errors.name && submitAttempted ? 'border-red-500' : ''} />
                  {errors.name && submitAttempted && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <Input label="Email" name="email" type="email" value={formData.email} onChange={handleInputChange} className={errors.email && submitAttempted ? 'border-red-500' : ''} />
                  {errors.email && submitAttempted && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <Input label="WhatsApp" name="whatsapp" type="tel" value={formData.whatsapp} onChange={handleInputChange} className={errors.whatsapp && submitAttempted ? 'border-red-500' : ''} />
                  {errors.whatsapp && submitAttempted && <p className="text-red-500 text-xs mt-1">{errors.whatsapp}</p>}
                </div>
                <div>
                  <Input label="DNI" name="dni" value={formData.dni} onChange={handleInputChange} className={errors.dni && submitAttempted ? 'border-red-500' : ''} />
                  {errors.dni && submitAttempted && <p className="text-red-500 text-xs mt-1">{errors.dni}</p>}
                </div>
              </div>
            </Card>

            {/* Método de Entrega */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Método de entrega</h2>
              <div className="space-y-4">
                <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${deliveryMethod === 'pickup' ? 'border-blue-500 bg-blue-50' : ''}`}>
                  <input type="radio" name="deliveryMethod" value="pickup" checked={deliveryMethod === 'pickup'} onChange={() => setDeliveryMethod('pickup')} className="mr-4" />
                  Retiro en el local (Gratis) - Independencia 900, Nueva Córdoba
                </label>
                <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${deliveryMethod === 'shipping' ? 'border-blue-500 bg-blue-50' : ''}`}>
                  <input type="radio" name="deliveryMethod" value="shipping" checked={deliveryMethod === 'shipping'} onChange={() => setDeliveryMethod('shipping')} className="mr-4" />
                  Envío a domicilio (Solo Córdoba Capital)
                </label>
              </div>
              {deliveryMethod === 'shipping' && (
                <div className="mt-4 pt-4 border-t grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <Input label="Domicilio Completo" name="address" value={formData.address} onChange={handleInputChange} className={errors.address && submitAttempted ? 'border-red-500' : ''} />
                    {errors.address && submitAttempted && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                  </div>
                  <Input label="Indicaciones extras" name="extra_info" value={formData.extra_info} onChange={handleInputChange} className="sm:col-span-2" />
                </div>
              )}
            </Card>

            {/* Método de Pago */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Método de pago</h2>
              <div className="space-y-4">
                <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${paymentMethod === 'store' ? 'border-blue-500 bg-blue-50' : ''}`}>
                  <input type="radio" name="paymentMethod" value="store" checked={paymentMethod === 'store'} onChange={() => setPaymentMethod('store')} className="mr-4" />
                  Pago en el local (Efectivo, transferencia, tarjetas)
                </label>
                {/* <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${paymentMethod === 'mercado_pago' ? 'border-blue-500 bg-blue-50' : ''}`}>
                  <input type="radio" name="paymentMethod" value="mercado_pago" checked={paymentMethod === 'mercado_pago'} onChange={() => setPaymentMethod('mercado_pago')} className="mr-4" />
                  Mercado Pago (Tarjetas de crédito, débito, dinero en cuenta)
                </label>
                <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${paymentMethod === 'qr' ? 'border-blue-500 bg-blue-50' : ''}`}>
                  <input type="radio" name="paymentMethod" value="qr" checked={paymentMethod === 'qr'} onChange={() => setPaymentMethod('qr')} className="mr-4" />
                  QR de Mercado Pago (Escanea y paga desde tu app)
                </label> */}
              </div>
            </Card>
            {serverError && <p className="text-red-500 text-center mt-4">{serverError}</p>}
            <Button 
              className="w-full mt-6" 
              type="submit" 
              disabled={isLoading || (stockValidation !== null && !stockValidation.valid)}
            >
              {isLoading ? 'Procesando...' : 
               stockValidation && !stockValidation.valid ? 'Stock insuficiente' : 
               'Finalizar Compra'}
            </Button>
          </form>
        </div>

        {/* Columna Derecha: Resumen del Carrito */}
        <div className="lg:col-span-1">
          <Card className="p-6 sticky top-8">
            <h2 className="text-xl font-semibold mb-4 border-b pb-4">Resumen de tu compra</h2>
            <div className="space-y-4">
              {items.map(item => (
                <div key={item.id} className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-500">Cantidad: {item.quantity}</p>
                      <p className="text-sm text-gray-500">Precio unitario: {formatPrice(item.price)}</p>
                    </div>
                  </div>
                  <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>
            <div className="border-t mt-4 pt-4 space-y-2">
              <div className="flex justify-between">
                <p>Subtotal</p>
                <p>{formatPrice(total)}</p>
              </div>
              <div className="flex justify-between">
                <p>Envío</p>
                <p>{deliveryMethod === 'shipping' ? 'A calcular' : 'Gratis'}</p>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <p>Total</p>
                <p>{formatPrice(total)}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
