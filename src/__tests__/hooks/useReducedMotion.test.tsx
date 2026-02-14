import { renderHook, act } from '@testing-library/react';
import { useReducedMotion } from '@/lib/hooks';

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

describe('useReducedMotion Hook', () => {
  it('should return false by default', () => {
    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(false);
  });

  it('should handle media query change', () => {
    const mockMatchMedia = jest.fn();
    let changeHandler: EventListener = () => {};
    
    mockMatchMedia.mockImplementation((query: string) => ({
      matches: false,
      media: query,
      addEventListener: (event: string, handler: EventListener) => {
        changeHandler = handler;
      },
      removeEventListener: jest.fn(),
    }));
    
    window.matchMedia = mockMatchMedia;

    const { result } = renderHook(() => useReducedMotion());
    
    act(() => {
      changeHandler({ matches: true } as MediaQueryListEvent);
    });

    expect(result.current).toBe(true);
  });
});
