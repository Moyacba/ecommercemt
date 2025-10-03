import React from 'react';

interface LogoProps {
  className?: string;
  ariaLabel?: string;
}

// Intenta importar como componente SVG, si no funciona usa <img>
const Logo: React.FC<LogoProps> = ({ className = 'h-10 w-auto mr-2', ariaLabel = 'MODOTECNO logo' }) => {
  try {
    // @ts-ignore
    // eslint-disable-next-line
    const { ReactComponent } = require('../../assets/LogoModotecno.svg');
    return <ReactComponent className={className} aria-label={ariaLabel} />;
  } catch (e) {
    // Fallback: usar <img> si el import como componente falla
    return <img src={('../../assets/LogoModotecno.svg')} className={className} alt={ariaLabel} />;
  }
};

export default Logo;
