import type { Project } from "../data/projects";

export default function ProjectPreview({ project }: { project: Project }) {
  return (
    <div
      className="project-preview"
      role="img"
      aria-label={`Illustrative dashboard interface preview for ${project.title}`}
    >
      <div className="preview-topbar">
        <div className="preview-brand">
          <span className="preview-brand-mark">C</span>
          <span>{project.title.length > 22 ? `${project.title.slice(0, 22)}…` : project.title}</span>
        </div>
        <span className="preview-window-dots"><i /><i /><i /></span>
      </div>

      <div className="preview-workspace">
        <aside className="preview-sidebar">
          <span className="preview-side-active" />
          <span />
          <span />
          <span />
          <span />
        </aside>

        <div className="preview-main">
          <div className="preview-heading">
            <div>
              <span className="preview-kicker">WORKSPACE / OVERVIEW</span>
              <strong>{project.category} dashboard</strong>
            </div>
            <span className="preview-period">Overview</span>
          </div>

          <div className="preview-metrics">
            <div><span>Overview</span><b>—</b><i /></div>
            <div><span>Activity</span><b>—</b><i /></div>
            <div><span>Insights</span><b>—</b><i /></div>
          </div>

          <div className="preview-lower">
            <div className="preview-chart">
              <div className="preview-chart-heading">
                <span>Activity</span>
                <i />
              </div>
              <div className="preview-bars">
                {[34, 52, 40, 72, 48, 84, 59, 92, 64, 76, 48, 68].map((height, index) => (
                  <span key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
              <div className="preview-chart-axis"><span>Recent</span><span>Timeline</span></div>
            </div>

            <div className="preview-activity">
              <span className="preview-activity-title">Workspace</span>
              <i /><i /><i />
            </div>
          </div>
        </div>
      </div>

      <span className="preview-label">INTERFACE CONCEPT</span>
    </div>
  );
}
