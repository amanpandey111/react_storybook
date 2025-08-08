// src/stories/Button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react'; // Import Meta and StoryObj types
import { fn } from '@storybook/test'; // Used to create mock functions for actions
import Button from './Button'; // Import your Button component

// 1. Define the Meta object for your component
//    'satisfies Meta<typeof Button>' provides excellent type-checking and autocompletion
//    for your args and argTypes based on your ButtonProps interface.
const meta = {
  title: 'Example/Button', // How your component will be grouped in the Storybook sidebar
  component: Button,       // The component itself
  parameters: {
    layout: 'centered', // Centers the component in the Storybook UI for better presentation
  },
  tags: ['autodocs'], // Enables auto-generated documentation for this component via addon-docs

  // 2. Define argTypes to customize how controls appear in the Storybook UI
  //    This uses @storybook/addon-controls.
  argTypes: {
    backgroundColor: { control: 'color' }, // Provides a color picker for this prop
    size: {
      control: { type: 'select' }, // Provides a dropdown for predefined options
      options: ['small', 'medium', 'large'],
    },
    label: { control: 'text' },       // Explicitly sets a text input control
    primary: { control: 'boolean' },  // Explicitly sets a checkbox control
    onClick: { action: 'clicked' },   // Explicitly defines an action name for this event
  },
  // 3. Define default args (props) for all stories in this file
  //    These are the initial values for the controls.
  args: {
    // Mock the onClick prop using fn() from @storybook/test.
    // This will make 'clicked' events appear in the Actions panel.
    onClick: fn(),
  },
} satisfies Meta<typeof Button>;

export default meta;

// 4. Define the Story type based on your meta object
type Story = StoryObj<typeof meta>;

// --- Define your individual stories here ---

export const Primary: Story = {
  args: {
    primary: true,
    label: 'Primary Button',
  },
};

export const Secondary: Story = {
  args: {
    label: 'Secondary Button',
  },
};

export const Large: Story = {
  args: {
    size: 'large',
    label: 'Large Button',
  },
};

export const Small: Story = {
  args: {
    size: 'small',
    label: 'Small Button',
  },
};

export const CustomBackground: Story = {
  args: {
    label: 'Custom Bg Button',
    backgroundColor: '#ff7f50', // Example custom background color
  },
};