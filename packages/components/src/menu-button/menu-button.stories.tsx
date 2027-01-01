import type { Meta, StoryObj } from '@storybook/react';
import { FaFilter } from 'react-icons/fa';

import MenuButton from './menu-button.component';

const meta = {
  title: 'Primitives/MenuButton',
  component: MenuButton,
  parameters: { layout: 'centered' },
  args: { label: 'Filters', icon: FaFilter, open: false },
} satisfies Meta<typeof MenuButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithCount: Story = { args: { count: 3 } };
export const Open: Story = { args: { open: true } };
export const Small: Story = { args: { small: true } };
