import { render, screen } from '@testing-library/react';
import { Button } from '@/components/ui/Button';

describe('Button Component', () => {
  it('renders button with correct text', () => {
    render(
      <Button href="/test">
        <span>Test Button</span>
      </Button>
    );

    expect(screen.getByText('Test Button')).toBeInTheDocument();
  });

  it('renders as external link when external prop is true', () => {
    const { container } = render(
      <Button href="https://example.com" external>
        <span>External</span>
      </Button>
    );

    const link = container.querySelector('a');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders internal link correctly', () => {
    const { container } = render(
      <Button href="/internal">
        <span>Internal</span>
      </Button>
    );

    const link = container.querySelector('a');
    expect(link).not.toHaveAttribute('target');
  });
});
