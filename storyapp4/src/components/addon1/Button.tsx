// src/components/Button.tsx
import React from 'react';

// Define the TypeScript interface for your component's props
interface ButtonProps {
  /** The text content of the button. */
  label: string;
  /** Whether the button is in a primary style. */
  primary?: boolean;
  /** Callback function to be called when the button is clicked. */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void; // More specific event type
  /** Size of the button. */
  size?: 'small' | 'medium' | 'large';
  /** Optional background color for the button (if you want to control it via props). */
  backgroundColor?: string;
}

// Use React.FC<ButtonProps> for the functional component with props type
const Button: React.FC<ButtonProps> = ({
  label,
  primary = false,
  onClick,
  size = 'medium',
  backgroundColor, // Include backgroundColor if you want to use it
}) => {
  const mode = primary ? 'storybook-button--primary' : 'storybook-button--secondary';
  return (
    <button
      type="button"
      className={['storybook-button', `storybook-button--${size}`, mode].join(' ')}
      onClick={onClick}
      style={{ backgroundColor }} // Apply background color from prop
    >
      {label}
    </button>
  );
};

export default Button;