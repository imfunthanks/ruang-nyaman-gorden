# Testing Guide

This project includes comprehensive testing setup with Jest, Playwright, and Storybook.

## Testing Stack

| Tool | Type | Use Case |
|------|------|----------|
| **Jest** + React Testing Library | Unit Tests | Components, hooks, utilities |
| **Playwright** | E2E Tests | User flows, cross-browser testing |
| **Storybook** | Visual Tests | Component development, visual regression |

## Running Tests

### Unit Tests (Jest)

```bash
# Run all unit tests
npm test

# Run tests in watch mode (for development)
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

### E2E Tests (Playwright)

```bash
# Run all E2E tests
npm run test:e2e

# Run E2E tests with UI mode
npm run test:e2e:ui

# Run specific test file
npx playwright test e2e/landing-page.spec.ts
```

### Visual Tests (Storybook)

```bash
# Start Storybook development server
npm run storybook

# Build Storybook for production
npm run build-storybook
```

## Test Structure

```
src/
├── __tests__/
│   ├── components/     # Component unit tests
│   │   └── Button.test.tsx
│   └── hooks/          # Hook tests
│       └── useReducedMotion.test.tsx
├── stories/            # Storybook stories
│   ├── UIButton.stories.tsx
│   └── ComparisonSlider.stories.tsx
│
e2e/                    # Playwright E2E tests
├── landing-page.spec.ts
└── location.spec.ts
```

## Writing Tests

### Unit Test Example

```tsx
// src/__tests__/components/Button.test.tsx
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
});
```

### E2E Test Example

```tsx
// e2e/landing-page.spec.ts
import { test, expect } from '@playwright/test';

test('should display the hero section', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Satu Gorden Bisa Mengubah Suasana Rumah')).toBeVisible();
});
```

### Storybook Story Example

```tsx
// src/stories/UIButton.stories.tsx
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Button } from '@/components/ui/Button';

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
};

export const Primary: Story = {
  args: {
    href: '/test',
    variant: 'primary',
    children: 'Primary Button',
  },
};
```

## Coverage Requirements

Minimum coverage thresholds:
- **Branches**: 70%
- **Functions**: 70%
- **Lines**: 70%
- **Statements**: 70%

View detailed coverage report after running:
```bash
npm run test:coverage
```

## Best Practices

1. **Unit Tests**: Test component behavior, not implementation
2. **E2E Tests**: Test critical user flows (navigation, CTA clicks)
3. **Accessibility**: Always include a11y tests in E2E
4. **Naming**: Use descriptive test names (`should...` or `renders...`)
5. **Coverage**: Aim for 80%+ on business logic

## CI/CD Integration

Tests run automatically on:
- Pull requests
- Main branch pushes

Commands used in CI:
```bash
npm test
npm run test:e2e
```
