import React, { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

// Esta página actúa como un intermediario que recibe la redirección de Mercado Pago
// y la reenvía a la página de confirmación de la orden final.
export default function PaymentStatusPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { clearCart } = useCart();

  useEffect(() => {
    // Obtenemos el ID de la orden desde la URL (Mercado Pago lo envía como external_reference)
    const orderId = searchParams.get('external_reference');

    if (orderId) {
      // Limpiamos el carrito, ya que la transacción (exitosa o no) ha finalizado.
      clearCart();
      // Redirigimos a la página de confirmación de la orden.
      navigate(`/order/${orderId}`);
    } else {
      // Si por alguna razón no hay ID de orden, redirigimos al inicio para evitar una página en blanco.
      navigate('/');
    }
  }, [searchParams, navigate, clearCart]);

  // Mostramos un mensaje de carga mientras se procesa la redirección.
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
      <div className="text-blue-600 font-semibold">Procesando información de tu pago...</div>
    </div>
  );
}

