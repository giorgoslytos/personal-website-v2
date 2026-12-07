import React from 'react';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { ScrollToHash } from './App';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('ScrollToHash', () => {
  it('waits for the route content to mount before scrolling to its hash', () => {
    const frames = [];
    vi.stubGlobal('requestAnimationFrame', (callback) => {
      frames.push(callback);
      return 1;
    });
    vi.stubGlobal('cancelAnimationFrame', vi.fn());

    render(
      <MemoryRouter initialEntries={['/projects/example#projects']}>
        <ScrollToHash />
      </MemoryRouter>
    );

    const target = document.createElement('div');
    target.id = 'projects';
    target.scrollIntoView = vi.fn();
    document.body.appendChild(target);

    frames[0]();

    expect(target.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
    target.remove();
  });
});
