// src/stories/Button.stories.tsx
import React from 'react';
import { Meta, Story } from '@storybook/react';
import Button from './Button1';

interface ButtonProps {
  label: string;
  backgroundColor: string;
  size: 'small' | 'medium' | 'large';
  disabled?: boolean;
}

// Meta configuration for the story
export default {
  title: 'Button',
  component: Button,
  argTypes: {
    label: {
      control: { type: 'text' }, // Text input for the label
      description: 'Label for the button',
    },
    backgroundColor: {
      control: { type: 'color' }, // Color picker for background color
      description: 'Background color of the button',
    },
    size: {
      control: { type: 'radio' }, // Radio button for selecting size
      options: ['small', 'medium', 'large'],
      description: 'Button size',
    },
    disabled: {
      control: { type: 'boolean' }, // Boolean toggle for disabled state
      description: 'Disable the button',
    },
  },
} as Meta;

// Template for the Button story
const Template: Story<ButtonProps> = (args:any) => <Button {...args} />;

// Default button story
export const DefaultButton = Template.bind({});
DefaultButton.args = {
  label: 'Click Me',
  backgroundColor: '#FF5733',
  size: 'medium',
  disabled: false,
};
