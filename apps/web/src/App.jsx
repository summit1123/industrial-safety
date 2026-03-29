import { NavLink, Route, Routes } from "react-router-dom";
import { useMemo } from "react";
import { DashboardPage } from "./routes/DashboardPage";
import { IncidentCreatePage } from "./routes/IncidentCreatePage";
import { StoryboardEditorPage } from "./routes/StoryboardEditorPage";
import { RenderJobPage } from "./routes/RenderJobPage";
import { WorkerLessonPlayerPage } from "./routes/WorkerLessonPlayerPage";

const navItems = [
  { to: "/", label: "Dashboard" },
  { to: "/incidents/new", label: "Incident Create" },
  { to: "/storyboard/demo", label: "Storyboard" },
  { to: "/renders/demo", label: "Render Job" },
  { to: "/learn/demo", label: "Worker Player" },
];

function AppShell({ children }) {
  const buildStamp = useMemo(
    () => new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date()),
    [],
  );

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-block">
          <p className="eyebrow">Shipyard OPS</p>
          <h1>Safety Replay</h1>
          <p className="sidebar-copy">
            Incident-to-video safety training web app for admin, reviewer, and worker workflows.
          </p>
        </div>

        <nav className="nav-list">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p className="eyebrow">Current Focus</p>
          <p className="sidebar-copy">36-second scene-based MVP with frame handoff continuity.</p>
        </div>
      </aside>

      <div className="main-shell">
        <header className="topbar">
          <div>
            <p className="eyebrow">Responsive Web App</p>
            <h2>Operational Design System</h2>
          </div>
          <div className="topbar-meta">
            <span className="status-pill is-success">System Ready</span>
            <span className="timestamp">{buildStamp}</span>
          </div>
        </header>

        <main className="content-shell">{children}</main>
      </div>
    </div>
  );
}

export function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/incidents/new" element={<IncidentCreatePage />} />
        <Route path="/storyboard/demo" element={<StoryboardEditorPage />} />
        <Route path="/renders/demo" element={<RenderJobPage />} />
        <Route path="/learn/demo" element={<WorkerLessonPlayerPage />} />
      </Routes>
    </AppShell>
  );
}
