// src/components/MyComponent.tsx
import React from 'react';
import './MyComponent.css';

export const MyComponent = () => {
  return (
    <div className="container">
      <h2>Welcome to Storybook Highlights</h2>
      <p>This is a paragraph of text. We will highlight the heading and the button.</p>
      <a href="#" className="storybook-link">Learn More</a>
      <button className="storybook-button">Click Me</button>
    </div>
  );
};