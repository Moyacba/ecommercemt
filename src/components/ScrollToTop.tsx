import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Componente que hace scroll al top automáticamente cuando cambia la ruta.
 * Soluciona el problema de mantener la posición de scroll al navegar entre páginas.
 */
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll al top cuando cambia la ruta
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant', // Cambio instantáneo sin animación
    });
  }, [pathname]);

  return null; // Este componente no renderiza nada
};

export default ScrollToTop;
