export const dashboardMetrics = [
  { label: "Open Incidents", value: "18", detail: "5 awaiting review" },
  { label: "Storyboard Drafts", value: "7", detail: "2 blocked" },
  { label: "Render Queue", value: "4", detail: "1 failed scene" },
  { label: "Completion Rate", value: "91%", detail: "Korean lessons" },
];

export const incidents = [
  {
    id: "INC-2401",
    title: "Crane load path entered during transfer",
    equipment: "Overhead crane",
    location: "Dry Dock A",
    severity: "warning",
    occurredAt: "2026-03-29 07:42",
  },
  {
    id: "INC-2402",
    title: "Confined space gas meter not verified",
    equipment: "Tank entry",
    location: "Module Bay 2",
    severity: "blocked",
    occurredAt: "2026-03-29 09:16",
  },
  {
    id: "INC-2403",
    title: "Torch hose routed across marked walkway",
    equipment: "Cutting torch station",
    location: "Block Line 4",
    severity: "ready",
    occurredAt: "2026-03-29 13:05",
  },
];

export const storyboardScenes = [
  {
    id: "scene_01",
    sceneType: "hazard_setup",
    durationSec: 12,
    cameraPlan: "top-down equipment view",
    safetyMessage: "Marked load path intersects active walkway.",
    continuity: "same crane position, same lighting direction",
  },
  {
    id: "scene_02",
    sceneType: "unsafe_precursor",
    durationSec: 12,
    cameraPlan: "rear three-quarter PPE silhouette",
    safetyMessage: "Worker enters boundary before spotter clears movement.",
    continuity: "handoff from scene_01 final frame",
  },
  {
    id: "scene_03",
    sceneType: "correct_method",
    durationSec: 12,
    cameraPlan: "wide overhead work zone",
    safetyMessage: "Boundary check, spotter confirmation, then lift resumes.",
    continuity: "same work zone with corrected controls",
  },
];

export const renderJob = {
  id: "job_render_demo",
  status: "retrying",
  progress: 68,
  steps: [
    { name: "Storyboard lock", status: "completed" },
    { name: "Scene 1 render", status: "completed" },
    { name: "Scene 2 render", status: "retrying" },
    { name: "Frame handoff extract", status: "completed" },
    { name: "Final assembly", status: "queued" },
  ],
};
