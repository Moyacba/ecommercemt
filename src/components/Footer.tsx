import React from 'react';
import { Link } from 'react-router-dom';
import { WhatsAppIcon, PhoneIcon, ClockIcon } from './ui/icons';

const Footer: React.FC = () => {
  const popularCategories = ['Samsung', 'Cargador', 'Auriculares', 'Gamer', 'Adaptador'];
  const customerServices = ['Home', 'Contacto', 'Terminos y condiciones', 'Preguntas frecuentes', 'Botón de arrepentimiento', 'Garantía y devoluciones'];

  return (
    <footer className="bg-core-primary text-white pt-12 pb-6 mt-8 sm:px-24">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Contenido principal del footer */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Columna 1: Logo, Contacto y Descarga */}
          <div className="col-span-1 md:col-span-2 space-y-6">
            <Link to="/" className="h-12 flex">
              <img src="/LogoModotecno.png" alt="Logo" className="h-full" />
              {/* <svg className='bg-blue-200 h-full' xmlns="http://www.w3.org/2000/svg">
                <use href="/logoMT.svg" className='h-10 bg-green-200' />
              </svg> */}
            </Link>
            <div className="space-y-4">
              <p className="font-semibold">Datos de contacto:</p>
              <div className="flex items-center gap-3">
                <WhatsAppIcon className="w-5 h-5" />
                <div>
                  <p className="text-sm">WhatsApp</p>
                  <a href="tel: 351 2515756" className="text-sm font-semibold hover:underline">351 251-5756</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <PhoneIcon className="w-5 h-5" />
                <div>
                  <p className="text-sm">Dirección</p>
                  <a href="independencia 900, B° Nueva Córdoba, Córdoba, Argentina." className="text-sm font-semibold hover:underline">Independencia 900, B° Nueva Córdoba, Córdoba, Argentina.</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ClockIcon className="w-5 h-5" />
                <div className='flex flex-col'>
                  <p className="text-sm">Horario de Atención</p>
                  <span className="text-sm font-semibold hover:underline"> Lunes a Viernes de 11:00hs a 20:30hs.</span>
                  <span className="text-sm font-semibold hover:underline"> Sabados de 11:00hs a 14:30hs.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Columna 2: Categorías Populares */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg relative pb-2">Categorías mas buscadas
              <span className="absolute bottom-0 left-0 w-1/4 h-0.5 bg-white"></span>
            </h3>
            <ul className="space-y-2">
              {popularCategories.map(cat =>
                <li key={cat}>
                  <Link
                    to={`/search?q=${encodeURIComponent(cat)}`}
                    className="text-sm hover:underline"
                  >
                    {cat}
                  </Link>
                </li>)}
            </ul>
          </div>

          {/* Columna 3: Servicios al Cliente */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg relative pb-2">Paginas frecuentes
              <span className="absolute bottom-0 left-0 w-1/4 h-0.5 bg-white"></span>
            </h3>
            <ul className="space-y-2">
              {customerServices.map(srv =>
                <li key={srv}>
                  <Link
                    to={`/search?q=${encodeURIComponent(srv)}`}
                    className="text-sm hover:underline"
                  >
                    {srv}
                  </Link>
                </li>)}            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 pt-6 text-center text-sm text-white/80">
          © {new Date().getFullYear()} MODOETCNO. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

