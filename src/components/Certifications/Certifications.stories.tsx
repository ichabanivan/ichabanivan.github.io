import type { Meta, StoryObj } from '@storybook/react-vite';
import { pageParameters } from '../../stories/parameters';
import { documents } from '../../stories/fixtures';
import { Certifications } from './Certifications';

const meta = {
  title: 'Components/Certifications',
  component: Certifications,
  parameters: pageParameters,
  args: { documents },
} satisfies Meta<typeof Certifications>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
