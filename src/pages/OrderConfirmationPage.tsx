import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import QRCode from 'react-qr-code';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { formatPrice } from '../utils/formatters';
import { PackageCheck } from 'lucide-react';

// Interfaces
interface OrderDetail {
  productoId: string;
  productoName: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  estado: string;
  metodo_pago: string;
  total: number;
  buyer: { nombre: string; email: string };
  detalles: OrderDetail[];
  createdAt: string;
}

// Helper Functions
const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' + new Date(dateString).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });

export default function OrderConfirmationPage() {
  const ticketRef = useRef<HTMLDivElement>(null);
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetch(`${import.meta.env.VITE_API_BASE_URL}/api/order/${id}`)
        .then(res => res.ok ? res.json() : Promise.reject(res.json()))
        .then(data => {setOrder(data)})
        .catch(async (errPromise) => {
          try {
            const err = await errPromise;
            setError(err.error || 'Error al cargar la orden.');
          } catch (e) {
            setError('Error de conexión o respuesta inválida del servidor.');
          }
        })
        .finally(() => {setLoading(false)});
    }
  }, [id]);

  const handleDownloadPDF = () => {
    if (ticketRef.current) {
      html2canvas(ticketRef.current, { scale: 2, backgroundColor: null }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', [80, 150]);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`comprobante-modotecno-${order?.id}.pdf`);
      });
    }
  };

  // Render states
  if (loading) return <div className="text-center py-20">Cargando...</div>;
  if (error) return <div className="text-center py-20 text-red-500">Error: {error}</div>;
  if (!order) return <div className="text-center py-20">No se encontró la orden.</div>;

  return (
    <div className="bg-gray-200 min-h-screen flex flex-col items-center justify-center p-4 font-sans">
      <div ref={ticketRef} className="bg-white w-full max-w-sm rounded-xl shadow-lg relative overflow-hidden">
        {/* Ticket cut-out effect */}
        <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-gray-200 rounded-full"></div>
        <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-gray-200 rounded-full"></div>

        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center space-x-2">
              <img src="../../assets/logoModotecnoPrimary.png" alt="Logo ModoTecno" className="w-36" />
              {/* <span className="font-bold text-lg">ModoTecno</span> */}
            </div>
            <div className="text-right text-xs text-gray-500">
              <div>Comprobante N° {order.id.substring(0, 8)}</div>
              <div>{formatDate(order.createdAt)}</div>
            </div>
          </div>

          {/* Thank you message */}
          <div className="text-center my-6">
            <h1 className="text-xl font-bold">¡Gracias por tu compra!</h1>
            <p className="text-sm text-gray-600 mt-1">Tu pedido <span className="font-semibold text-blue-600">#{order.id.substring(0, 8)}</span> ha sido procesado.</p>
          </div>

          {/* Dashed line */}
          <div className="border-t-2 border-dashed border-gray-300 my-4"></div>

          {/* Order Details */}
          <div className="space-y-4 text-sm">
            {order.detalles.map((item, index) => (
              <div key={item.productoId} className="grid grid-cols-12 gap-2">
                <div className="col-span-1 text-gray-500">{index + 1}</div>
                <div className="col-span-7">
                  <p className="font-semibold text-sm">{item.productoName}</p>
                  <p className="text-sm text-gray-600">Cantidad: {item.quantity}</p>
                </div>
                <div className="col-span-4 text-right font-semibold">{formatPrice(item.price * item.quantity)}</div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="flex justify-between text-xl font-bold text-gray-900 pt-4">
              <span>Total</span>
              <span>{formatPrice(order.total)}</span>
            </div>
            <div className="flex justify-between items-center text-xs text-gray-500 mt-1">
              <span>Método de pago</span>
              <span>{order.metodo_pago.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
            </div>
          </div>

          {/* QR Code Section */}
          <div className="flex items-center justify-center space-x-4 mt-8 p-4 bg-gray-50 rounded-lg">
            <QRCode value={order.id} size={80} />
            <div className="text-sm">
              <p className="font-bold">Escanea para entrega</p>
              <p className="text-gray-600">Usa este QR para agilizar el retiro de tu pedido.</p>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-xs text-gray-400 mt-6">
            <p>MODOTECNO - Soluciones Tecnológicas</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full max-w-sm mt-6 space-y-2">
        <Button onClick={handleDownloadPDF} className="w-full flex items-center justify-center"><PackageCheck className="w-4 h-4 mr-2" />Descargar Comprobante</Button>
        <Link to="/" className="block">
          <Button variant='outline' className='w-full'>Volver al inicio</Button>
        </Link>
      </div>
    </div>
  );
}
