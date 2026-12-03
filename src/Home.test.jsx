import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Home from './pages/Home/Home';
import { ScrollContext } from './contexts/ScrollContext';

vi.mock('gsap', () => ({
  gsap: {
    from: vi.fn(),
    fromTo: vi.fn(),
  },
}));

afterEach(cleanup);

describe('Home', () => {
  it('renders the intro content', () => {
    render(
      <ScrollContext.Provider value={{ scrollPos: 0, navPos: { pre: 0, now: 0 } }}>
        <Home />
      </ScrollContext.Provider>
    );

    expect(screen.getByText('Hi!')).toBeTruthy();
    expect(screen.getByText('George Litos')).toBeTruthy();
  });
});
