// src/components/Button1.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import Button1 from './Button1';
import { action } from '@storybook/addon-actions';

const meta: Meta<typeof Button1> = {
  title: 'components/Button1',
  component: Button1,
};

export default meta;
type Story = StoryObj<typeof Button1>;

export const Clickable: Story = {
  args: {
    children: 'Click me!',
    // onClick: action('button-clicked'), // ✅ This logs clicks in the "Actions" panel
    // onClick: action('button-clicked'), // ✅ This logs clicks in the "Actions" panel
  },
};
