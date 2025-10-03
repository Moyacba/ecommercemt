import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { CartProvider } from './context/CartContext';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';

// Lazy loading de componentes para mejorar performance
const Home = lazy(() => import('./pages/Home'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const SearchResultsPage = lazy(() => import('./pages/SearchResultsPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const PaymentStatusPage = lazy(() => import('./pages/PaymentStatusPage'));
const OrderConfirmationPage = lazy(() => import('./pages/OrderConfirmationPage'));
const QRPaymentPage = lazy(() => import('./pages/QRPaymentPage'));

// Componente de loading
const PageLoader: React.FC = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
      <p className="text-gray-600">Cargando...</p>
    </div>
  </div>
);

const App: React.FC = () => (
  <HelmetProvider>
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Checkout y estado de pago sin Layout ni Navbar/Footer */}
            <Route path="/checkout/:status" element={<PaymentStatusPage />} />
            <Route path="/qr-payment/:id" element={<QRPaymentPage />} />
            <Route path="/order-confirmation/:id" element={<OrderConfirmationPage />} />
            {/* Resto de la app con Layout */}
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/search" element={<SearchResultsPage />} />
              <Route path="/cart" element={<CartPage />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </CartProvider>
  </HelmetProvider>
);

export default App;
