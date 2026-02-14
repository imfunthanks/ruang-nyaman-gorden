import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComparisonSlider } from '@/components/ui/ComparisonSlider';

const meta: Meta<typeof ComparisonSlider> = {
  title: 'UI/ComparisonSlider',
  component: ComparisonSlider,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ComparisonSlider>;

export const Default: Story = {
  args: {
    beforeSrc: '/images/gallery1_before.png',
    afterSrc: '/images/gallery1_after.png',
    beforeAlt: 'Before installation',
    afterAlt: 'After installation',
    label: 'Comparison slider',
  },
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
};

export const Landscape: Story = {
  args: {
    beforeSrc: '/images/hero_before.jpg',
    afterSrc: '/images/hero_after.jpg',
    beforeAlt: 'Before',
    afterAlt: 'After',
    label: 'Hero comparison',
  },
  parameters: {
    viewport: {
      defaultViewport: 'desktop',
    },
  },
};
