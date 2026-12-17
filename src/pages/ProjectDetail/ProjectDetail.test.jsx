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
  descriptionPreview: 'This project combines 2 different APIs.',
  description:
    '## Project overview\n\nThe app combines **two public APIs** to show dog information.',
  projectTechs: [
    'Angular 11',
    'Angular Material',
    'RxJS',
    'TypeScript',
    'Angular Router',
    'Angular CDK',
    'HttpClient',
  ],
  projectLinks: [
    'https://github.com/giorgoslytos/dog-breeds',
    'https://giorgoslytos.github.io/dog-breeds/home',
  ],
  projectImg: 'dog-breeds.png',
};

const secondProject = {
  id: 'mbTJ52QFU0WqZbb75ZbT',
  projectNum: '02',
  projectName: 'Quiz App',
  descriptionPreview: 'A quiz app.',
  description: '## Project overview\n\nA configurable trivia quiz.',
  projectTechs: ['React'],
  projectLinks: ['https://github.com/giorgoslytos/quiz-app'],
  projectImg: 'quiz-app.png',
};

const thirdProject = {
  id: 'rIdi35AEJnJkgORyuQor',
  projectNum: '03',
  projectName: 'Personal Webpage (v2)',
  descriptionPreview: 'Portfolio site.',
  description: '## Project overview\n\nA personal portfolio website.',
  projectTechs: ['React', 'Firebase'],
  projectLinks: ['https://github.com/giorgoslytos/personal-website-v2'],
  projectImg: 'personal-website.png',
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
    expect(
      screen.getByText('This project combines 2 different APIs.')
    ).toBeTruthy();
    expect(screen.queryByText('TypeScript')).toBeNull();
    fireEvent.click(imageLink);

    expect(screen.getByText('Dog Breeds')).toBeTruthy();
    expect(
      screen.getByRole('img', { name: 'Dog Breeds' }).getAttribute('src')
    ).toBe('/projects_images/dog-breeds.png');
    expect(screen.getByRole('heading', { name: 'Project overview' })).toBeTruthy();
    expect(screen.getByText('two public APIs').tagName).toBe('STRONG');
    expect(screen.getByText('Angular 11')).toBeTruthy();
    expect(screen.getByText('TypeScript')).toBeTruthy();
    expect(screen.getByText('Angular CDK')).toBeTruthy();
    expect(screen.queryByText('HttpClient')).toBeNull();
    expect(screen.getByRole('link', { name: 'View Repository' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'View Live Demo' })).toBeTruthy();
  });

  it('navigates to previous and next projects', () => {
    render(
      <FirebaseContext.Provider
        value={{ projects: [sampleProject, secondProject, thirdProject] }}
      >
        <MemoryRouter initialEntries={[`/projects/${secondProject.id}`]}>
          <Route path="/projects/:projectId" component={ProjectDetail} />
        </MemoryRouter>
      </FirebaseContext.Provider>
    );

    const prevLink = screen.getByRole('link', {
      name: /Previous: Dog Breeds/i,
    });
    const nextLink = screen.getByRole('link', {
      name: /Next: Personal Webpage \(v2\)/i,
    });

    expect(prevLink.getAttribute('href')).toBe(`/projects/${sampleProject.id}`);
    expect(nextLink.getAttribute('href')).toBe(`/projects/${thirdProject.id}`);

    fireEvent.click(nextLink);
    expect(screen.getByText('Personal Webpage (v2)')).toBeTruthy();
    expect(
      screen.queryByRole('link', { name: /Next:/i })
    ).toBeNull();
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

  it('navigates to the project route when clicking the project title link', () => {
    render(
      <FirebaseContext.Provider value={{ projects: [sampleProject] }}>
        <ResizeContext.Provider value={{ width: 600, windowWidth: 1200 }}>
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

    fireEvent.click(screen.getByRole('link', { name: 'Dog Breeds' }));

    expect(
      screen.getByRole('heading', { name: 'Project overview' })
    ).toBeTruthy();
  });

  it('navigates to the project route when clicking the project card body in mobile view', () => {
    render(
      <FirebaseContext.Provider value={{ projects: [sampleProject] }}>
        <ResizeContext.Provider value={{ width: 320, windowWidth: 390 }}>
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

    fireEvent.click(screen.getByText('This project combines 2 different APIs.'));

    expect(
      screen.getByRole('heading', { name: 'Project overview' })
    ).toBeTruthy();
  });

  it('does not navigate to the project route when clicking an external icon link in mobile view', () => {
    const { container } = render(
      <FirebaseContext.Provider value={{ projects: [sampleProject] }}>
        <ResizeContext.Provider value={{ width: 320, windowWidth: 390 }}>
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

    const repoLink = container.querySelector(
      `a[href="${sampleProject.projectLinks[0]}"]`
    );
    const preventNavigation = (event) => event.preventDefault();
    repoLink.addEventListener('click', preventNavigation);

    fireEvent.click(repoLink.querySelector('svg'));

    expect(
      screen.queryByRole('heading', { name: 'Project overview' })
    ).toBeNull();
    expect(
      screen.getByText('This project combines 2 different APIs.')
    ).toBeTruthy();
  });

  it('does not navigate to the project route when clicking the preview description in desktop view', () => {
    render(
      <FirebaseContext.Provider value={{ projects: [sampleProject] }}>
        <ResizeContext.Provider value={{ width: 550, windowWidth: 1200 }}>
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

    fireEvent.click(screen.getByText('This project combines 2 different APIs.'));

    expect(
      screen.queryByRole('heading', { name: 'Project overview' })
    ).toBeNull();
  });
});
