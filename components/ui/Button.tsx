import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary'
  
  const variantStyles = {
    primary: 'bg-[#00429d] text-white hover:bg-[#1E3A8A] focus:ring-[#00429d]',
    secondary: 'bg-white text-[#00429d] border-2 border-[#00429d] hover:bg-[#f5f5f5] focus:ring-[#00429d]',
    ghost: 'bg-transparent text-[#00429d] hover:bg-gray-100 focus:ring-[#00429d]'
  }
  
  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }
  
  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

