import type { Project } from "../data/projects";
import ProjectPreview from "./ProjectPreview";

function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="project-card">
      {project.images?.length ? <div className="project-gallery" tabIndex={0} role="region" aria-label={`${project.title} pictures — scroll to browse`}>{project.images.map((src, i) => <img key={i} src={src} alt={`${project.title} — image ${i + 1}`} loading="lazy" />)}</div> : <ProjectPreview project={project} />
      }
      <div className="project-body">
        <div className="project-meta"><p className="eyebrow">{project.contribution}</p><span className={`project-status status-${project.status}`}>{project.status === "in-progress" ? "In progress" : project.status === "concept" ? "Early concept" : "Completed"}</span></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {!!project.technologies.length && <details className="technology-details">
        <summary>Technologies · {project.technologies.length} entries</summary>
        <ul className="tags">
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        </details>}
        {project.phase && <p className="project-phase"><strong>Current focus:</strong> {project.phase}</p>}
        {project.updatedAt && <p className="project-updated">Latest update · {project.updatedAt}</p>}
        <div className="project-links">
          {project.repositoryUrl && (
            <a
              className="text-link"
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Repository ↗
            </a>
          )}
          {project.demoUrl && (
            <a
              className="text-link"
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live demo ↗
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

export default ProjectCard;
