import React, { useEffect, useState, useRef, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ScrollContext } from '../../contexts/ScrollContext';
import { Pivot as Hamburger } from 'hamburger-react';
import './NavBar.scss';
import { gsap } from 'gsap';
import { CSSPlugin } from 'gsap/CSSPlugin';
import { CSSRulePlugin } from 'gsap/CSSRulePlugin';

gsap.registerPlugin(CSSPlugin, CSSRulePlugin);

const NavBar = () => {
  const { scrollPos, navPos } = useContext(ScrollContext);
  const { pathname, hash } = useLocation();
  const [isOpen, setOpen] = useState(false);
  const [hashLocation, setHashLocation] = useState(() => hash.slice(1) || 'home');

  const revealRefs = useRef([]);
  revealRefs.current = [];
  const headerRef = useRef();
  const rule = CSSRulePlugin.getRule('.active:after');

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'auto';
  }, [isOpen]);

  useEffect(() => {
    setHashLocation(hash.slice(1) || 'home');
  }, [hash]);

  useEffect(() => {
    const handleNav = () => {
      setHashLocation(window.location.hash.slice(1) || 'home');
    };

    window.addEventListener('hashchange', handleNav);
    return () => window.removeEventListener('hashchange', handleNav);
  }, []);

  const navLocation = pathname.startsWith('/projects') ? 'projects' : hashLocation;

  useEffect(() => {
    gsap.from(headerRef.current, {
      autoAlpha: 0,
      duration: 1.2,
      ease: 'none',
      delay: 0.8,
    });
    revealRefs.current.forEach((el, index) => {
      gsap.fromTo(
        el,
        {
          top: '-20px',
          opacity: 0,
          visibility: 'hidden',
        },
        {
          duration: 1.2,
          opacity: 1,
          visibility: 'visible',
          top: '0px',
          ease: 'power4',
          delay: `${0.8 + index * 0.15}`,
        }
      );
    });
  }, []);
  useEffect(() => {
    gsap.fromTo(
      rule,
      {
        width: '0%',
      },
      {
        width: '100%',
        delay: 3.8,
        duration: 0.8,
      }
    );
  }, [rule]);

  const addToRefs = (el) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  return (
    <>
      <div
        ref={headerRef}
        className={`NavBar ${
          scrollPos !== 0 || isOpen === true ? 'shadow' : ''
        } ${navPos.now > navPos.pre ? 'hide' : ''}`}
      >
        <Hamburger toggled={isOpen} toggle={setOpen} color="#00ffec" />
        <div className="text-large white">{}</div>
        <div className="menu">
          <Link
            ref={addToRefs}
            to="/#home"
            className={`menu-item h5 ${navLocation === 'home' ? 'active' : ''}`}
          >
            <span className="q3">01. </span>home
          </Link>
          <Link
            ref={addToRefs}
            to="/#about"
            className={`menu-item h5 ${
              navLocation === 'about' ? 'active' : ''
            }`}
          >
            <span className="q3">02. </span>about
          </Link>
          <Link
            ref={addToRefs}
            to="/#projects"
            className={`menu-item h5 ${
              navLocation === 'projects' ? 'active' : ''
            }`}
          >
            <span className="q3">03. </span>projects
          </Link>
          <Link
            ref={addToRefs}
            to="/#contact"
            className={`cta ${navLocation === 'contact' ? 'cta-active' : ''}`}
          >
            <div className="q3">Contact</div>
          </Link>
        </div>
      </div>
      <div
        className="menu-mobile"
        style={{
          transform: isOpen ? 'translateY(0%)' : 'translateY(100%)',
          pointerEvents: isOpen ? 'auto' : 'none',
        }}
      >
        <Link
          to="/#home"
          className={`menu-item h5 ${navLocation === 'home' ? 'active' : ''}`}
          onClick={() => setOpen(false)}
        >
          <span className="q3">01. </span>home
        </Link>
        <Link
          to="/#about"
          className={`menu-item h5 ${navLocation === 'about' ? 'active' : ''}`}
          onClick={() => setOpen(false)}
        >
          <span className="q3">02. </span>about
        </Link>
        <Link
          to="/#projects"
          onClick={() => setOpen(false)}
          className={`menu-item h5 ${
            navLocation === 'projects' ? 'active' : ''
          }`}
        >
          <span className="q3">03. </span>projects
        </Link>

        <Link
          to="/#contact"
          className={`cta ${navLocation === 'contact' ? 'cta-active' : ''}`}
          onClick={() => setOpen(false)}
        >
          <div className="q3">Contact</div>
        </Link>
      </div>
    </>
  );
};

export default NavBar;
