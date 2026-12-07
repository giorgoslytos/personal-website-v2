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

const normalizeTechnology = (technology) => technology.toLowerCase().trim();

const matchesTechnology = (technology, candidate) => {
  const normalizedTechnology = normalizeTechnology(technology);
  const normalizedCandidate = normalizeTechnology(candidate);
  return (
    normalizedTechnology === normalizedCandidate ||
    (normalizedCandidate.includes('(aem)') &&
      (normalizedTechnology === 'aem' ||
        normalizedTechnology === 'adobe experience manager'))
  );
};

const uniqueItems = (items) =>
  Array.from(
    new Map(items.map((item) => [normalizeTechnology(item), item])).values()
  );

const getCollectionValues = (collection, property) =>
  collection ? collection.flatMap((item) => item[property] || []) : [];

const animateBadges = (badges, trigger, idPrefix) => {
  badges.forEach((badge, index) => {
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
          id: `${idPrefix}-${index + 1}`,
          trigger,
          start: 'top 50%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
};

const renderLoader = () => (
  <Loader
    type="ThreeDots"
    color="#00ffec"
    height="100"
    width="100"
    style={{ textAlign: 'center', margin: '10rem' }}
  />
);

const About = () => {
  const {
    aboutInfo,
    currentStack,
    pastStack,
    otherStack,
    technologies,
  } = useContext(FirebaseContext);

  const aboutParagraphs = getCollectionValues(aboutInfo, 'paragraphs');
  const coreStack = uniqueItems(getCollectionValues(currentStack, 'technologies'));
  const previousTechnologies = uniqueItems(
    getCollectionValues(pastStack, 'technologies')
  );
  const otherTechnologies = uniqueItems(
    getCollectionValues(otherStack, 'technologies')
  );
  const excludedTools = [...coreStack, ...previousTechnologies];
  const currentTools = uniqueItems(
    getCollectionValues(technologies, 'technologies')
  ).filter(
    (technology) =>
      !excludedTools.some((excluded) => matchesTechnology(technology, excluded))
  );

  const textRefs = useRef([]);
  const techBadgeRefs = useRef([]);
  const otherBadgeRefs = useRef([]);
  const pastBadgeRefs = useRef([]);
  const mainSkillBadgeRefs = useRef([]);
  const otherDivRef = useRef(null);
  const pastDivRef = useRef(null);
  const mainSkillsDivRef = useRef(null);
  const techsDivRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    gsapLine(lineRef.current, 1.2);
  }, []);

  useEffect(() => {
    textRefs.current.forEach((el) => {
      gsapShorthand(el, 1.2, '30px');
    });
  }, [aboutInfo]);

  useEffect(() => {
    animateBadges(mainSkillBadgeRefs.current, mainSkillsDivRef.current, 'main-skills');
  }, [currentStack]);

  useEffect(() => {
    animateBadges(otherBadgeRefs.current, otherDivRef.current, 'other-stack');
  }, [otherStack]);

  useEffect(() => {
    animateBadges(pastBadgeRefs.current, pastDivRef.current, 'past-stack');
  }, [pastStack]);

  useEffect(() => {
    animateBadges(techBadgeRefs.current, techsDivRef.current, 'techs');
  }, [technologies]);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [currentStack, otherStack, pastStack, technologies]);

  const addRef = (refList) => (el) => {
    if (el && !refList.current.includes(el)) {
      refList.current.push(el);
    }
  };

  const addToTextRefs = addRef(textRefs);
  const addToMainSkillsBadgeRefs = addRef(mainSkillBadgeRefs);
  const addToOtherBadgeRefs = addRef(otherBadgeRefs);
  const addToPastBadgeRefs = addRef(pastBadgeRefs);
  const addToTechBadgeRefs = addRef(techBadgeRefs);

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
          {aboutInfo ? (
            aboutParagraphs.map((paragraph, index) => (
              <p className="text-medium white" ref={addToTextRefs} key={index}>
                {paragraph}
              </p>
            ))
          ) : (
            renderLoader()
          )}
        </div>
      </div>
      <div className="flex">
        <CircleTitle num="02.02" title="Skills" />
        <div className="content">
          <p className="text-medium white m-2" ref={addToTextRefs}>
            My current core stack includes:
          </p>
          <div
            className="text-center"
            ref={mainSkillsDivRef}
            role="group"
            aria-label="Core stack"
          >
            {currentStack
              ? coreStack.map((skill) => (
                  <Badge
                    name={skill}
                    key={skill}
                    ref={addToMainSkillsBadgeRefs}
                  />
                ))
              : renderLoader()}
          </div>
          <p className="text-medium white m-2" ref={addToTextRefs}>
            Other technologies I have experience with:
          </p>
          <div
            className="text-center"
            ref={otherDivRef}
            role="group"
            aria-label="Other technologies"
          >
            {otherStack
              ? otherTechnologies.map((technology) => (
                  <Badge
                    name={technology}
                    key={technology}
                    ref={addToOtherBadgeRefs}
                  />
                ))
              : renderLoader()}
          </div>
          <p className="text-medium white m-2" ref={addToTextRefs}>
            Previous technologies I have worked with:
          </p>
          <div
            className="text-center"
            ref={pastDivRef}
            role="group"
            aria-label="Previous technologies"
          >
            {pastStack
              ? previousTechnologies.map((technology) => (
                  <Badge
                    name={technology}
                    key={technology}
                    ref={addToPastBadgeRefs}
                  />
                ))
              : renderLoader()}
          </div>
        </div>
      </div>
      <div className="flex">
        <CircleTitle num="02.03" title="Toolset" />
        <div className="content">
          <p className="text-medium white m-2" ref={addToTextRefs}>
            Tools and utilities I use in my day-to-day development workflow:
          </p>
          <div
            className="text-center"
            ref={techsDivRef}
            role="group"
            aria-label="Current toolset"
          >
            {technologies
              ? currentTools.map((tech) => (
                  <Badge name={tech} key={tech} ref={addToTechBadgeRefs} />
                ))
              : renderLoader()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
