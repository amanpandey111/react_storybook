// src/components/Button1.tsx
import React from 'react';

type ButtonProps = {
  onClick: () => void;
  children: React.ReactNode;
};

const Button1 = ({ onClick, children }: ButtonProps) => (
  <button onClick={onClick}>{children}</button>
);

export default Button1;
