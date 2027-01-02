import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';

import ExpandButton from './expand-button.component';

const meta = {
  title: 'Primitives/ExpandButton',
  component: ExpandButton,
  parameters: { layout: 'centered' },
  args: { open: false, onToggle: () => {}, label: 'Western Europe' },
} satisfies Meta<typeof ExpandButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const Open: Story = { args: { open: true } };
export const IconOnly: Story = { args: { iconOnly: true, label: 'Western Europe' } };
export const Toggles: Story = {
  render: ( args ) => {
    const [ open, setOpen ] = useState( false );
    return <ExpandButton { ...args } open={ open } onToggle={ () => setOpen( !open ) } />;
  },
};
