import ProjectCard from "./ProjectCard";
import type { Project } from "../data/projects";

export default function InProgress({ projects }: { projects: Project[] }) {
  return (
    <section id="building" className="section building-section">
      <p className="eyebrow">02 / The workbench</p>
      <div className="section-heading">
        <div>
          <h2>Currently building.</h2>
          <p>
            Active engineering work, experiments, and systems being shaped in
            the open.
          </p>
        </div>
        <span className="live-indicator">
          <i aria-hidden="true" />
          {projects.length.toString().padStart(2, "0")} ACTIVE PROJECTS
        </span>
      </div>
      {projects.length ? (
        <ul className="project-grid building-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      ) : (
        <div className="building-empty">
          <span className="empty-orbit" aria-hidden="true">✳</span>
          <div>
            <h3>The next build is taking shape.</h3>
            <p>
              In-progress projects and early concepts will appear here when
              they are ready to share.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
