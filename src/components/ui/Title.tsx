import React from 'react';

export interface TitleProps {
  children: React.ReactNode;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
}

const Title: React.FC<TitleProps> = ({ children, level = 1, className = '' }) => {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements;
  const base = 'font-bold text-gray-900';
  const sizes = {
    1: 'text-3xl',
    2: 'text-2xl',
    3: 'text-xl',
    4: 'text-lg',
    5: 'text-base',
    6: 'text-sm',
  };
  return (
    <Tag className={`${base} ${sizes[level]} ${className}`}>{children}</Tag>
  );
};

export default Title;
