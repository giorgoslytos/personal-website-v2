import React, { useContext, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Loader from 'react-loader-spinner';
import { FirebaseContext } from '../../contexts/FirebaseContext';
import Badge from '../../components/Badge/Badge';
import { resolveProjectImage } from '../../utils/resolveProjectImage';
import './ProjectDetail.scss';

const ProjectDetail = () => {
  const { projectId } = useParams();
  const { projects } = useContext(FirebaseContext);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  if (!projects) {
    return (
      <div className="ProjectDetail">
        <Loader
          type="ThreeDots"
          color="#00ffec"
          height="100"
          width="100"
          style={{ textAlign: 'center', margin: '10rem' }}
        />
      </div>
    );
  }

  const project = projects.find(
    (item) => item.id === projectId || item.projectNum === projectId
  );

  if (!project) {
    return (
      <div className="ProjectDetail">
        <div className="project-detail-not-found">
          <h1 className="h3 white">Project not found</h1>
          <Link to="/#projects" className="project-detail-back">
            ← Back to projects
          </Link>
        </div>
      </div>
    );
  }

  const [githubUrl, liveUrl] = project.projectLinks || [];
  const projectImgSrc = resolveProjectImage(project.projectImg);

  return (
    <div className="ProjectDetail">
      <Link to="/#projects" className="project-detail-back">
        ← Back to projects
      </Link>
      <div className="title">
        <div className="title-content">
          <span className="q3">03.{project.projectNum} </span>
          {project.projectName}
        </div>
        <div className="title-line"></div>
      </div>
      <div className="project-detail-body">
        {projectImgSrc && (
          <div className="project-detail-image-wrapper">
            <img
              src={projectImgSrc}
              alt={project.projectName}
              className="project-detail-image"
            />
          </div>
        )}
        <p className="text-medium white project-detail-desc">
          {project.projectDesc}
        </p>
        {project.projectTechs && project.projectTechs.length > 0 && (
          <div
            className="project-detail-badges"
            role="group"
            aria-label="Project technologies"
          >
            {project.projectTechs.map((tech) => (
              <Badge name={tech} key={tech} />
            ))}
          </div>
        )}
        <div className="project-detail-links">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-detail-link"
            >
              View Repository
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-detail-link"
            >
              View Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
