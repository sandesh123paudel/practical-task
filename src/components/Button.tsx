'use client';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md', 
  className = '',
  disabled = false 
}) => {
  const baseStyles = 'font-medium transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100';
  
  const variants = {
    primary: 'bg-[#222222] hover:bg-[#333333] text-white',
    secondary: 'bg-white hover:bg-gray-100 text-black'
  };
  
  const sizes = {
    sm: 'px-2 py-1.5 text-sm',
    md: 'px-4 py-3 text-sm',
    lg: 'px-6 py-4 text-base'
  };
  
  const roundedStyles = variant === 'primary' ? 'rounded-r-full rounded-l-3xl' : 'rounded-full';
  
  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${roundedStyles} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
