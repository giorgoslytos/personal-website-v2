import React from 'react';
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import About from './About';
import { FirebaseContext } from '../../contexts/FirebaseContext';

vi.mock('gsap', () => ({
  gsap: {
    fromTo: vi.fn(),
    registerPlugin: vi.fn(),
  },
}));
vi.mock('gsap/CSSPlugin', () => ({ CSSPlugin: {} }));
vi.mock('gsap/CSSRulePlugin', () => ({ CSSRulePlugin: {} }));
vi.mock('gsap/ScrollTrigger', () => ({ ScrollTrigger: { refresh: vi.fn() } }));
vi.mock('../../components/CircleTitle/CircleTitle', () => ({
  default: () => null,
}));
vi.mock('../../utils/gsapLine', () => ({ gsapLine: vi.fn() }));
vi.mock('../../utils/gsapShorthand', () => ({ gsapShorthand: vi.fn() }));

afterEach(cleanup);

describe('About', () => {
  it('renders about info and stack collections from Firestore context', () => {
    render(
      <FirebaseContext.Provider
        value={{
          aboutInfo: [
            {
              paragraphs: [
                "I'm George, a software engineer based in Thessaloniki, Greece.",
              ],
            },
          ],
          currentStack: [
            { technologies: ['Node.js', 'TypeScript', 'TanStack Query'] },
          ],
          otherStack: [{ technologies: ['Vue', 'PostgreSQL'] }],
          pastStack: [
            { technologies: ['jQuery', 'Postman', 'Bootstrap', 'Adobe XD'] },
          ],
          technologies: [{ technologies: ['Postman', 'Adobe XD', 'Vite'] }],
        }}
      >
        <About />
      </FirebaseContext.Provider>
    );

    expect(
      screen.getByText(
        "I'm George, a software engineer based in Thessaloniki, Greece."
      )
    ).toBeTruthy();

    const coreStack = within(screen.getByRole('group', { name: 'Core stack' }));
    const otherTechnologies = within(
      screen.getByRole('group', { name: 'Other technologies' })
    );
    const previousTechnologies = within(
      screen.getByRole('group', { name: 'Previous technologies' })
    );
    const currentToolset = within(
      screen.getByRole('group', { name: 'Current toolset' })
    );

    expect(coreStack.getByText('Node.js')).toBeTruthy();
    expect(coreStack.getByText('TypeScript')).toBeTruthy();
    expect(coreStack.getByText('TanStack Query')).toBeTruthy();
    expect(coreStack.queryByText('jQuery')).toBeNull();

    expect(otherTechnologies.getByText('Vue')).toBeTruthy();
    expect(otherTechnologies.getByText('PostgreSQL')).toBeTruthy();

    ['jQuery', 'Postman', 'Bootstrap', 'Adobe XD'].forEach((technology) => {
      expect(previousTechnologies.getByText(technology)).toBeTruthy();
      expect(currentToolset.queryByText(technology)).toBeNull();
    });
    expect(currentToolset.getByText('Vite')).toBeTruthy();
  });
});
