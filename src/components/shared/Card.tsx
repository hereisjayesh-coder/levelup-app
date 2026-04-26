import React from 'react';

interface CardProps {
   children: React.ReactNode;
   className?: string;
   elevated?: boolean;
   onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
   children,
   className = '',
   elevated = false,
   onClick,
}) => {
   const baseClass = elevated ? 'card-elevated' : 'card';
   const clickableClass = onClick ? 'cursor-pointer hover:scale-[1.02] transition-transform' : '';

   return (
      <div className={`${baseClass} ${clickableClass} ${className}`} onClick={onClick}>
         {children}
      </div>
   );
};
