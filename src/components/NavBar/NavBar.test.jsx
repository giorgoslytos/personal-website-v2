import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import NavBar from './NavBar';
import { ScrollContext } from '../../contexts/ScrollContext';

vi.mock('gsap', () => ({
  gsap: {
    from: vi.fn(),
    fromTo: vi.fn(),
    registerPlugin: vi.fn(),
  },
}));
vi.mock('gsap/CSSPlugin', () => ({ CSSPlugin: {} }));
vi.mock('gsap/CSSRulePlugin', () => ({
  CSSRulePlugin: { getRule: vi.fn(() => ({})) },
}));
vi.mock('hamburger-react', () => ({
  Pivot: () => null,
}));

afterEach(cleanup);

describe('NavBar', () => {
  it('highlights the projects nav item on project detail routes', () => {
    render(
      <ScrollContext.Provider value={{ scrollPos: 0, navPos: { pre: 0, now: 0 } }}>
        <MemoryRouter initialEntries={['/projects/zvqE1bVPcI1ZNNBYdxiT']}>
          <NavBar />
        </MemoryRouter>
      </ScrollContext.Provider>
    );

    const projectLinks = screen.getAllByRole('link', { name: /projects/i });
    const homeLinks = screen.getAllByRole('link', { name: /home/i });

    projectLinks.forEach((link) => {
      expect(link.className).toContain('active');
    });
    homeLinks.forEach((link) => {
      expect(link.className).not.toContain('active');
    });
  });
});
