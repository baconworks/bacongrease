import type { Meta, StoryObj } from '@storybook/react';
import { FaArrowRight } from 'react-icons/fa';

import Button from './button.component';
import { buttonVariants } from './types/button.types';

const meta = {
  title: 'Primitives/Button',
  component: Button,
  parameters: { layout: 'centered' },
  argTypes: {
    variant: {
      control: 'select',
      options: buttonVariants,
    },
    styleOptions: {
      control: 'check',
      options: [ 'circle', 'control', 'gradient', 'invert', 'outline', 'pill', 'reverse', 'shadow', 'small', 'text' ],
    },
  },
  args: {
    label: 'Button',
    variant: 'primary',
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <Button label="Primary" variant="primary" />
      <Button label="Secondary" variant="secondary" />
      <Button label="Tertiary" variant="tertiary" />
      <Button label="Greyscale" variant="greyscale" />
      <Button label="Success" variant="success" />
      <Button label="Info" variant="info" />
      <Button label="Warning" variant="warning" />
      <Button label="Danger" variant="danger" />
    </div>
  ),
};

export const StyleOptions: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      <Button label="Gradient" styleOptions={ [ 'gradient' ] } />
      <Button label="Outline" styleOptions={ [ 'outline' ] } />
      <Button label="Text" styleOptions={ [ 'text' ] } />
      <Button label="Pill" styleOptions={ [ 'pill' ] } />
      <Button label="Shadow" styleOptions={ [ 'shadow' ] } />
    </div>
  ),
};

// TEXT — a word that acts, inside a line of text: the Button's own size, inline, the line unbroken.
export const TextInALine: Story = {
  render: () => (
    <p style={{ margin: 0 }}>
      Payment Terms <Button label="Edit" styleOptions={ [ 'text' ] } /> · <Button label="Remove" variant="danger" styleOptions={ [ 'text' ] } />
    </p>
  ),
};

// SMALL — every variant and style at the small size; a solid and an outline side by side keep one height.
export const Small: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
      <Button label="Cancel" variant="greyscale" styleOptions={ [ 'outline', 'small' ] } />
      <Button label="Save" styleOptions={ [ 'small' ] } />
      <Button label="Delete" variant="danger" styleOptions={ [ 'small' ] } />
    </div>
  ),
};

export const WithIcon: Story = {
  args: {
    label: 'Continue',
    icon: FaArrowRight,
    styleOptions: [ 'gradient', 'reverse' ],
  },
};

export const Disabled: Story = {
  args: { label: 'Disabled', disabled: true },
};
