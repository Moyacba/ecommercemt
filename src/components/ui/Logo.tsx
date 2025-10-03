import React from 'react';

interface LogoProps {
  className?: string;
  ariaLabel?: string;
}

// Logo usando imagen desde public
const Logo: React.FC<LogoProps> = ({ className = 'h-10 w-auto mr-2', ariaLabel = 'MODOTECNO logo' }) => {
  return <img src="/LogoModotecno.png" className={className} alt={ariaLabel} />;
};

export default Logo;
