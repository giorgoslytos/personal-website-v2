import React, { useRef, useEffect } from 'react';
import { BrowserRouter, Route, Switch, useLocation } from 'react-router-dom';
import ResizeContextProvider from './contexts/ResizeContext';
import FirebaseContextProvider from './contexts/FirebaseContext';
import ScrollContextProvider from './contexts/ScrollContext';
import Projects from './pages/Projects/Projects';
import ProjectDetail from './pages/ProjectDetail/ProjectDetail';
import Contact from './pages/Contact/Contact';
import About from './pages/About/About';
import Home from './pages/Home/Home';
import NavBar from './components/NavBar/NavBar';
import { gsap } from 'gsap';

export const ScrollToHash = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      return;
    }

    const targetId = hash.slice(1);
    const frame = window.requestAnimationFrame(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
};

function App() {
  const headerRef = useRef()
  useEffect(() => {
    gsap.from(headerRef.current,
      {
        autoAlpha: 0,
        backgroundColor: '#00ffec',
        opacity: 1,
        duration: 2,
        ease: 'power2',
      });
  }, []);
  return (
    <div className="App" id="home" ref={headerRef}>
      <BrowserRouter>
        <ScrollToHash />
        <FirebaseContextProvider>
          <ScrollContextProvider>
            <ResizeContextProvider>
              <NavBar />
              <div className="container">
                <Switch>
                  <Route exact path="/">
                    <Home />
                    <About />
                    <Projects />
                    <Contact />
                  </Route>
                  <Route path="/projects/:projectId" component={ProjectDetail} />
                </Switch>
              </div>
            </ResizeContextProvider>
          </ScrollContextProvider>
        </FirebaseContextProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
