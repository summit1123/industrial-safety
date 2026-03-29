import { useEffect, useState } from "react";
import { dashboardMetrics, incidents, renderJob } from "./mockData";

export function DashboardPage() {
  const [apiStatus, setApiStatus] = useState("Checking API...");

  useEffect(() => {
    const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:8787";

    fetch(`${baseUrl}/health`)
      .then((response) => response.json())
      .then((data) => setApiStatus(`${data.service}: ${data.status}`))
      .catch(() => setApiStatus("API unavailable"));
  }, []);

  return (
    <div className="page-stack">
      <section className="hero-card">
        <div>
          <p className="eyebrow">Admin Console</p>
          <h3>Safety command dashboard</h3>
          <p className="section-copy">
            This scaffold shows the information density, system states, and scene-based video workflow needed
            for the industrial safety MVP.
          </p>
        </div>
        <div className="hero-side">
          <span className="status-pill">{apiStatus}</span>
          <p className="section-copy">Frontend is already wired to the API health endpoint.</p>
        </div>
      </section>

      <section className="metric-grid">
        {dashboardMetrics.map((metric) => (
          <article key={metric.label} className="metric-card">
            <p className="eyebrow">{metric.label}</p>
            <strong>{metric.value}</strong>
            <span>{metric.detail}</span>
          </article>
        ))}
      </section>

      <section className="two-column-grid">
        <article className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Recent Incidents</p>
              <h3>Review-ready cases</h3>
            </div>
            <span className="status-pill is-warning">2 need action</span>
          </div>
          <div className="table-like">
            {incidents.map((incident) => (
              <div key={incident.id} className="table-row">
                <div>
                  <strong>{incident.id}</strong>
                  <p>{incident.title}</p>
                </div>
                <div>{incident.equipment}</div>
                <div>{incident.location}</div>
                <div>
                  <span className={`status-pill is-${incident.severity}`}>{incident.severity}</span>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Render Queue</p>
              <h3>{renderJob.id}</h3>
            </div>
            <span className="status-pill is-blocked">{renderJob.status}</span>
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
      </section>
    </div>
  );
}
