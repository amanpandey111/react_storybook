// src/components/Button.tsx
import React from 'react';

// Define ButtonProps interface to type the props
export interface ButtonProps {
  label: string;
  backgroundColor: string;
  size: 'small' | 'medium' | 'large';
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ label, backgroundColor, size, disabled }) => {
  return (
    <button
      style={{ backgroundColor }}
      className={`button-${size}`}
      disabled={disabled}
    >
      {label}
    </button>
  );
};

export default Button;
