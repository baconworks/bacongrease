import type { Meta, StoryObj } from '@storybook/react';
import { FaXmark } from 'react-icons/fa6';

import IconButton from './icon-button.component';

const meta = {
  title: 'Primitives/IconButton',
  component: IconButton,
  parameters: { layout: 'centered' },
  args: { icon: FaXmark, label: 'Close' },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Small: Story = { args: { small: true, label: 'Clear selection' } };
export const Danger: Story = { args: { small: true, variant: 'danger', label: 'Remove Europe' } };
