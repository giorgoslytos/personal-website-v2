
import React, { createContext, useState, useEffect } from 'react';
import firebase from '../firebase/config'
export const FirebaseContext = createContext();

const FirebaseContextProvider = (props) => {
  const [projects, setProjects] = useState(null);
  const [skills, setSkills] = useState(null);
  const [mainSkills, setMainSkills] = useState(null);
  const [technologies, setTechnologies] = useState(null);
  const [aboutInfo, setAboutInfo] = useState(null);
  const [currentStack, setCurrentStack] = useState(null);
  const [pastStack, setPastStack] = useState(null);
  const [otherStack, setOtherStack] = useState(null);

  useEffect(() => {
    (async () => {
      const db = firebase.firestore();
      const mapDocs = (snap) => snap.docs.map(doc => ({ ...doc.data(), id: doc.id }));
      const [
        projectsSnap,
        skillsSnap,
        mainSkillsSnap,
        technologiesSnap,
        aboutInfoSnap,
        currentStackSnap,
        pastStackSnap,
        otherStackSnap,
      ] = await Promise.all([
        db.collection("projects").orderBy('projectNum', 'asc').get(),
        db.collection("skills").get(),
        db.collection("main-skills").get(),
        db.collection("technologies").get(),
        db.collection("about_info").get(),
        db.collection("current_stack").get(),
        db.collection("past_stack").get(),
        db.collection("other_stack").get(),
      ]);

      setProjects(mapDocs(projectsSnap));
      setSkills(mapDocs(skillsSnap));
      setMainSkills(mapDocs(mainSkillsSnap));
      setTechnologies(mapDocs(technologiesSnap));
      setAboutInfo(mapDocs(aboutInfoSnap));
      setCurrentStack(mapDocs(currentStackSnap));
      setPastStack(mapDocs(pastStackSnap));
      setOtherStack(mapDocs(otherStackSnap));
    })()
  }, []);

  return (
    <FirebaseContext.Provider
      value={{
        projects,
        skills,
        technologies,
        mainSkills,
        aboutInfo,
        currentStack,
        pastStack,
        otherStack,
      }}
    >
      {props.children}
    </FirebaseContext.Provider>
  );
}

export default FirebaseContextProvider;