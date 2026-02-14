import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Button } from '@/components/ui/Button';

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'whatsapp'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    external: {
      control: 'boolean',
    },
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    href: '/test',
    variant: 'primary',
    size: 'md',
    children: 'Primary Button',
  },
};

export const Secondary: Story = {
  args: {
    href: '/test',
    variant: 'secondary',
    size: 'md',
    children: 'Secondary Button',
  },
};

export const WhatsApp: Story = {
  args: {
    href: 'https://wa.me/1234567890',
    variant: 'whatsapp',
    size: 'lg',
    external: true,
    children: 'Chat WhatsApp',
  },
};

export const Small: Story = {
  args: {
    href: '/test',
    variant: 'primary',
    size: 'sm',
    children: 'Small Button',
  },
};

export const Large: Story = {
  args: {
    href: '/test',
    variant: 'primary',
    size: 'lg',
    children: 'Large Button',
  },
};

export const ExternalLink: Story = {
  args: {
    href: 'https://example.com',
    variant: 'primary',
    size: 'md',
    external: true,
    children: 'External Link',
  },
};
