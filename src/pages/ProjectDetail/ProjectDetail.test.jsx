import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Switch } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Project from '../../components/Project/Project';
import ProjectDetail from './ProjectDetail';
import { FirebaseContext } from '../../contexts/FirebaseContext';
import { ResizeContext } from '../../contexts/ResizeContext';

vi.mock('../../utils/gsapShorthand', () => ({ gsapShorthand: vi.fn() }));
vi.stubGlobal('scrollTo', vi.fn());

afterEach(cleanup);

const sampleProject = {
  id: 'y6fzzcMSMmQ1I8FCzLuj',
  projectNum: '01',
  projectName: 'Dog Breeds',
  projectDesc: 'This project combines 2 different APIs.',
  projectTechs: ['Angular 11', 'Material UI', 'RxJS'],
  projectLinks: [
    'https://github.com/giorgoslytos/dog-breeds',
    'https://giorgoslytos.github.io/dog-breeds/home',
  ],
  projectImg: 'dog-breeds.png',
};

describe('Project routes', () => {
  it('navigates to the project route when clicking the project image', () => {
    render(
      <FirebaseContext.Provider value={{ projects: [sampleProject] }}>
        <ResizeContext.Provider value={{ width: 600 }}>
          <MemoryRouter initialEntries={['/']}>
            <Switch>
              <Route exact path="/">
                <Project align="left" projectInfo={sampleProject} />
              </Route>
              <Route path="/projects/:projectId" component={ProjectDetail} />
            </Switch>
          </MemoryRouter>
        </ResizeContext.Provider>
      </FirebaseContext.Provider>
    );

    const imageLink = screen.getByRole('link', {
      name: 'View Dog Breeds details',
    });
    fireEvent.click(imageLink);

    expect(screen.getByText('Dog Breeds')).toBeTruthy();
    expect(
      screen.getByRole('img', { name: 'Dog Breeds' }).getAttribute('src')
    ).toBe('/projects_images/dog-breeds.png');
    expect(
      screen.getByText('This project combines 2 different APIs.')
    ).toBeTruthy();
    expect(screen.getByText('Angular 11')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'View Repository' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'View Live Demo' })).toBeTruthy();
  });

  it('renders a not-found state for an unknown project route', () => {
    render(
      <FirebaseContext.Provider value={{ projects: [sampleProject] }}>
        <MemoryRouter initialEntries={['/projects/nonexistent']}>
          <Route path="/projects/:projectId" component={ProjectDetail} />
        </MemoryRouter>
      </FirebaseContext.Provider>
    );

    expect(screen.getByText('Project not found')).toBeTruthy();
    expect(
      screen.getByRole('link', { name: '← Back to projects' })
    ).toBeTruthy();
  });
});
