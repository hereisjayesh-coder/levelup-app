import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
   variant?: 'primary' | 'gold' | 'success' | 'accent' | 'secondary';
   children: React.ReactNode;
   isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
   variant = 'primary',
   children,
   isLoading = false,
   className = '',
   disabled,
   ...props
}) => {
   const variantClasses = {
      primary: 'btn-primary',
      gold: 'btn-gold',
      success: 'btn-success',
      accent: 'btn-accent',
      secondary: 'bg-surface border border-border text-textPrimary hover:bg-surface2',
   };

   return (
      <button
         className={`btn ${variantClasses[variant]} ${className} ${(disabled || isLoading) ? 'opacity-50 cursor-not-allowed' : ''
            }`}
         disabled={disabled || isLoading}
         {...props}
      >
         {isLoading ? (
            <div className="flex items-center gap-2">
               <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
               Loading...
            </div>
         ) : (
            children
         )}
      </button>
   );
};
