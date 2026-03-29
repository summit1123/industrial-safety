import { renderJob } from "./mockData";

export function RenderJobPage() {
  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <p className="eyebrow">Render Monitoring</p>
          <h3>Scene-by-scene job detail</h3>
          <p className="section-copy">
            The route structure is ready for async polling, OpenAI webhook status sync, and scene-level retries.
          </p>
        </div>
        <span className="status-pill is-warning">{renderJob.status}</span>
      </section>

      <section className="two-column-grid">
        <article className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Progress</p>
              <h3>{renderJob.progress}% complete</h3>
            </div>
          </div>
          <div className="progress-track">
            <div className="progress-bar" style={{ width: `${renderJob.progress}%` }} />
          </div>
          <div className="step-list">
            {renderJob.steps.map((step) => (
              <div key={step.name} className="step-row">
                <span>{step.name}</span>
                <span className={`status-pill is-${step.status}`}>{step.status}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="panel panel-compact">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Output Policy</p>
              <h3>Readiness gates</h3>
            </div>
          </div>
          <div className="stack-list">
            <div className="message-box">
              <strong>Scene retry</strong>
              <p>Failures are isolated to the scene level. Final assembly stays queued until every scene passes.</p>
            </div>
            <div className="message-box">
              <strong>Frame handoff</strong>
              <p>Last frame extraction is already part of the required pipeline and belongs between scene render and assembly.</p>
            </div>
            <div className="message-box is-error">
              <strong>Blocked publish</strong>
              <p>Reviewer signoff and moderation are still missing. This is expected at the scaffold stage.</p>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
