import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => (
  <div className={`bg-white border border-gray-100 overflow-hidden rounded-xl shadow hover:outline hover:outline-1 hover:outline-core-primary transition duration-300 ease-in-out hover:shadow-lg ${className}`}>
    {children}
  </div>
);

export default Card;
