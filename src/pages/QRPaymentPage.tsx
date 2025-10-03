import React, { useEffect, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { orderService } from '../services/apiService';

interface QRPaymentPageProps {}

const QRPaymentPage: React.FC<QRPaymentPageProps> = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutos en segundos
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'approved' | 'rejected'>('pending');

  // Obtener datos del QR del state de navegación
  const qrData = location.state?.qrData;

  useEffect(() => {
    if (!qrData || !orderId) {
      navigate('/');
      return;
    }

    // Contador regresivo
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Polling para verificar el estado del pago cada 5 segundos
    const statusInterval = setInterval(async () => {
      try {
        const order = await orderService.getById(orderId);
        
        if (order.estado === 'PAGADO') {
          setPaymentStatus('approved');
          clearInterval(statusInterval);
          clearInterval(timer);
          setTimeout(() => {
            navigate(`/order-confirmation/${orderId}`);
          }, 2000);
        } else if (order.estado === 'RECHAZADO') {
          setPaymentStatus('rejected');
          clearInterval(statusInterval);
          clearInterval(timer);
        }
      } catch (error) {
        // Silenciosamente continuar polling si falla
        console.error('Error verificando estado del pago:', error);
      }
    }, 5000);

    return () => {
      clearInterval(timer);
      clearInterval(statusInterval);
    };
  }, [qrData, orderId, navigate]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!qrData) {
    return (
      <div className="text-center py-20">
        <p className="text-red-500">No se pudo cargar el código QR. Intenta nuevamente.</p>
        <Button onClick={() => navigate('/')} className="mt-4">Volver al inicio</Button>
      </div>
    );
  }

  if (paymentStatus === 'approved') {
    return (
      <div className="max-w-md mx-auto p-4 sm:p-6 lg:p-8">
        <Card className="p-6 text-center">
          <div className="text-green-600 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-green-600 mb-2">¡Pago Aprobado!</h1>
          <p className="text-gray-600 mb-4">Tu pago fue procesado exitosamente.</p>
          <p className="text-sm text-gray-500">Redirigiendo a la confirmación...</p>
        </Card>
      </div>
    );
  }

  if (paymentStatus === 'rejected') {
    return (
      <div className="max-w-md mx-auto p-4 sm:p-6 lg:p-8">
        <Card className="p-6 text-center">
          <div className="text-red-600 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-red-600 mb-2">Pago Rechazado</h1>
          <p className="text-gray-600 mb-4">Hubo un problema con tu pago. Intenta nuevamente.</p>
          <Button onClick={() => navigate('/')} className="mt-4">Volver al inicio</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-4 sm:p-6 lg:p-8">
      <Card className="p-6">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold mb-2">Pagar con QR</h1>
          <p className="text-gray-600 mb-4">Escanea el código QR con tu app de Mercado Pago</p>
          
          {/* Contador regresivo */}
          <div className="bg-yellow-100 text-yellow-800 px-3 py-2 rounded-md mb-4">
            <p className="text-sm font-semibold">Tiempo restante: {formatTime(timeLeft)}</p>
          </div>
        </div>

        {/* Código QR */}
        <div className="flex justify-center mb-6">
          <div className="bg-white p-4 rounded-lg shadow-lg">
            <img 
              src={`data:image/png;base64,${qrData}`} 
              alt="Código QR de pago" 
              className="w-64 h-64"
            />
          </div>
        </div>

        {/* Instrucciones */}
        <div className="space-y-3 text-sm text-gray-600 mb-6">
          <div className="flex items-start">
            <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-3 mt-0.5">1</span>
            <p>Abre tu app de Mercado Pago</p>
          </div>
          <div className="flex items-start">
            <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-3 mt-0.5">2</span>
            <p>Toca "Pagar con QR" o el ícono de la cámara</p>
          </div>
          <div className="flex items-start">
            <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-3 mt-0.5">3</span>
            <p>Escanea este código QR</p>
          </div>
          <div className="flex items-start">
            <span className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-3 mt-0.5">4</span>
            <p>Confirma el pago en tu app</p>
          </div>
        </div>

        {/* Estado del pago */}
        <div className="text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500 mr-2"></div>
            <span className="text-gray-600">Esperando pago...</span>
          </div>
          
          <Button 
            onClick={() => navigate(`/order-confirmation/${orderId}`)} 
            className="w-full"
            variant="outline"
          >
            Ver detalles de la orden
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default QRPaymentPage;
