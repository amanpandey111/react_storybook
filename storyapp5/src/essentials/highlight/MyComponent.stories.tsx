// src/components/MyComponent.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { useChannel } from 'storybook/preview-api';
import { HIGHLIGHT } from 'storybook/highlight';
import { MyComponent } from './MyComponent';

// This is the metadata for our component stories
const meta = {
  component: MyComponent,
  tags: ['autodocs'],
  title: 'Example/MyComponent',
} satisfies Meta<typeof MyComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

// This is a default story without any highlighting
export const Default: Story = {};

// This story demonstrates how to highlight specific elements
export const Highlighted: Story = {
  // The play function runs after the story is rendered
  play: async () => {
    // We get the emit function from the useChannel hook
    const emit = useChannel({});

    // We emit the HIGHLIGHT event with our CSS selectors
    emit(HIGHLIGHT, {
      selectors: ['h2', '.storybook-button', '.storybook-link'],
    });
  },
};