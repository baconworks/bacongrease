import type { Meta, StoryObj } from '@storybook/react';

import Chip from './chip.component';

const meta = {
  title: 'Primitives/Chip',
  component: Chip,
  parameters: { layout: 'centered' },
  args: { children: 'Western Europe' },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { onRemove: () => {}, removeLabel: 'Remove Western Europe' } };
export const Clear: Story = { args: { children: 'The Glass Horizon', onRemove: () => {}, removeLabel: 'Clear film', removeVariant: 'greyscale' } };
export const NameOnly: Story = {};
export const Pressable: Story = { args: { children: 'Script', onClick: () => {} } };
export const Selected: Story = { args: { children: 'Script', onClick: () => {}, selected: true } };
