import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingWhatsappButton from './ui/FloatingWhatsappButton';

const Layout: React.FC = () => {
  const location = useLocation();
  const hideWhatsapp =
    location.pathname.startsWith('/cart') ||
    location.pathname.startsWith('/qr-payment') ||
    location.pathname.startsWith('/order-confirmation');

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Outlet />
      </main>
      <Footer />
      {!hideWhatsapp && <FloatingWhatsappButton />}
    </div>
  );
};

export default Layout;
