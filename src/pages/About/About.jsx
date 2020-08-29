import React, { useEffect, useContext, useRef } from 'react';
import './About.scss';
import CircleTitle from '../../components/CircleTitle/CircleTitle';
import { FirebaseContext } from '../../contexts/FirebaseContext';
import Badge from '../../components/Badge/Badge';
import Loader from 'react-loader-spinner';
import { gsap } from 'gsap';
import { CSSPlugin } from 'gsap/CSSPlugin';
import { CSSRulePlugin } from 'gsap/CSSRulePlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsapLine } from '../../utils/gsapLine';
import { gsapShorthand } from '../../utils/gsapShorthand';

gsap.registerPlugin(CSSPlugin, CSSRulePlugin);

const About = () => {
  const { skills, mainSkills, technologies } = useContext(FirebaseContext);
  const textRefs = useRef([]);
  const techBadgeRefs = useRef([]);
  const skillBadgeRefs = useRef([]);
  const mainSkillBadgeRefs = useRef([]);
  const skillsDivRef = useRef([]);
  const mainSkillsDivRef = useRef([]);
  const techsDivRef = useRef([]);
  const lineRef = useRef([]);

  useEffect(() => {
    textRefs.current.forEach((el, index) => {
      gsapShorthand(el, 1.2, '30px');
    });
    gsapLine(lineRef.current, 1.2);
  }, []);

  useEffect(() => {
    skillBadgeRefs.current.forEach((badge, index) => {
      gsap.fromTo(
        badge,
        {
          autoAlpha: 0,
          top: '20px',
        },
        {
          duration: 0.5,
          delay: `${index * 0.1}`,
          autoAlpha: 1,
          top: 0,
          ease: 'power4.inOut',
          scrollTrigger: {
            id: `skills-${index + 1}`,
            trigger: skillsDivRef.current,
            start: 'top 50%',
            toggleActions: 'play none none none',
          },
        }
      );
    });
  }, [skills]);

  useEffect(() => {
    mainSkillBadgeRefs.current.forEach((badge, index) => {
      gsap.fromTo(
        badge,
        {
          autoAlpha: 0,
          top: '20px',
        },
        {
          duration: 0.5,
          delay: `${index * 0.1}`,
          autoAlpha: 1,
          top: 0,
          ease: 'power4.inOut',
          scrollTrigger: {
            id: `main-skills-${index + 1}`,
            trigger: mainSkillBadgeRefs.current,
            start: 'top 50%',
            toggleActions: 'play none none none',
          },
        }
      );
    });
  }, [mainSkills]);

  useEffect(() => {
    techBadgeRefs.current.forEach((badge, index) => {
      gsap.fromTo(
        badge,
        {
          autoAlpha: 0,
          top: '20px',
        },
        {
          duration: 0.5,
          delay: `${index * 0.1}`,
          autoAlpha: 1,
          top: 0,
          ease: 'power4.inOut',
          scrollTrigger: {
            id: `techs-${index + 1}`,
            trigger: techsDivRef.current,
            start: 'top 50%',
            toggleActions: 'play none none none',
          },
        }
      );
    });
  }, [technologies]);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [skills, technologies]);

  const addToTextRefs = (el) => {
    if (el && !textRefs.current.includes(el)) {
      textRefs.current.push(el);
    }
  };
  const addToSkillsBadgeRefs = (el) => {
    if (el && !skillBadgeRefs.current.includes(el)) {
      skillBadgeRefs.current.push(el);
    }
  };
  const addToMainSkillsBadgeRefs = (el) => {
    if (el && !mainSkillBadgeRefs.current.includes(el)) {
      mainSkillBadgeRefs.current.push(el);
    }
  };
  const addToTechBadgeRefs = (el) => {
    if (el && !techBadgeRefs.current.includes(el)) {
      techBadgeRefs.current.push(el);
    }
  };

  return (
    <div className="About" id="about">
      <div className="title">
        <div className="title-content">
          <span className="q3">02. </span>
          about
        </div>
        <div className="title-line" ref={lineRef}></div>
      </div>
      <div className="flex">
        <CircleTitle num="02.01" title="About Me" />
        <div className="content mx-2">
          <p className="text-medium white" ref={addToTextRefs}>
            I'm George, a software engineer based in Thessaloniki, Greece.
          </p>
          <p className="text-medium white" ref={addToTextRefs}>
            I hold a degree from the Department of Electrical and Computer
            Engineering at the University of Thessaly.
          </p>
          <p className="text-medium white" ref={addToTextRefs}>
            I specialize primarily in front-end development, with professional
            and personal experience in back-end engineering as well.
          </p>
          <p className="text-medium white" ref={addToTextRefs}>
            I enjoy building responsive websites and web applications while
            staying up to date with modern web technologies.
          </p>
          <p className="text-medium white" ref={addToTextRefs}>
            Professionally, I have worked as an Adobe Experience Manager (AEM)
            developer—a Java-based CMS—alongside technologies such as jQuery,
            Bootstrap, and Parsley.
          </p>
        </div>
      </div>
      <div className="flex">
        <CircleTitle num="02.02" title="Skills" />
        <div className="content">
          <p className="text-medium white m-2" ref={addToTextRefs}>
            My core expertise lies in JavaScript and the modern front-end stack.
            In particular, I have hands-on experience with the following
            technologies:
          </p>
          <div className="text-center" ref={mainSkillsDivRef}>
            {mainSkills && mainSkills[0].skills ? (
              mainSkills[0].skills.map((skill) => (
                <Badge
                  name={skill}
                  key={skill}
                  ref={addToMainSkillsBadgeRefs}
                />
              ))
            ) : (
              <Loader
                type="ThreeDots"
                color="#00ffec"
                height="100"
                width="100"
                style={{ textAlign: 'center', margin: '10rem' }}
              />
            )}
          </div>
          <p className="text-medium white m-2" ref={addToTextRefs}>
            Additional languages, libraries, and frameworks I have worked with
            across professional and personal projects:
          </p>
          <div className="text-center" ref={skillsDivRef}>
            {skills && skills[0].skills ? (
              skills[0].skills.map((skill) => (
                <Badge name={skill} key={skill} ref={addToSkillsBadgeRefs} />
              ))
            ) : (
              <Loader
                type="ThreeDots"
                color="#00ffec"
                height="100"
                width="100"
                style={{ textAlign: 'center', margin: '10rem' }}
              />
            )}
          </div>
        </div>
      </div>
      <div className="flex">
        <CircleTitle num="02.03" title="Toolset" />
        <div className="content">
          <p className="text-medium white m-2" ref={addToTextRefs}>
            Tools and utilities I rely on in my day-to-day development workflow:
          </p>
          <div className="text-center" ref={techsDivRef}>
            {technologies && technologies[0].technologies ? (
              technologies[0].technologies.map((tech) => (
                <Badge name={tech} key={tech} ref={addToTechBadgeRefs} />
              ))
            ) : (
              <Loader
                type="ThreeDots"
                color="#00ffec"
                height="100"
                width="100"
                style={{ textAlign: 'center', margin: '10rem' }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
