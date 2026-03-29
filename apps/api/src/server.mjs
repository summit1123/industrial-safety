import { createServer } from "node:http";

const incidents = [
  {
    id: "INC-2401",
    title: "Crane load path entered during transfer",
    equipmentId: "eq_crane_alpha",
    type: "near_miss",
    locationZone: "Dry Dock A",
    status: "submitted",
  },
  {
    id: "INC-2402",
    title: "Confined space gas meter not verified",
    equipmentId: "eq_confined_tank_02",
    type: "hazard_observation",
    locationZone: "Module Bay 2",
    status: "draft",
  },
];

const renderJob = {
  id: "job_render_demo",
  type: "lesson.render_storyboard",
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

const demoStoryboard = {
  lessonId: "lesson_demo",
  scenes: [
    {
      id: "scene_01",
      order: 1,
      sceneType: "hazard_setup",
      durationSec: 12,
      cameraPlan: "top-down equipment view",
      promptText: "Marked load path intersects active walkway.",
      continuityMode: "FRAME_HANDOFF",
      narration: { ko: "중량물 이동 경로가 보행 동선과 겹칩니다." },
      captions: { ko: "중량물 하부 진입 금지" },
      sourceRefs: ["INC-2401"],
    },
    {
      id: "scene_02",
      order: 2,
      sceneType: "unsafe_precursor",
      durationSec: 12,
      cameraPlan: "rear three-quarter PPE silhouette",
      promptText: "Worker enters boundary before spotter clearance.",
      continuityMode: "FRAME_HANDOFF",
      narration: { ko: "감시자 확인 전에 작업자가 경계 안으로 들어옵니다." },
      captions: { ko: "경계선 진입 전 스포터 확인" },
      sourceRefs: ["INC-2401"],
    },
    {
      id: "scene_03",
      order: 3,
      sceneType: "correct_method",
      durationSec: 12,
      cameraPlan: "wide overhead work zone",
      promptText: "Boundary check, clearance, then lift resumes.",
      continuityMode: "FRAME_HANDOFF",
      narration: { ko: "경계 확인과 스포터 승인 후 작업을 재개합니다." },
      captions: { ko: "확인 후 작업 재개" },
      sourceRefs: ["INC-2401", "sop-crane-02"],
    },
  ],
};

function json(res, statusCode, body) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(JSON.stringify(body));
}

function notFound(res) {
  json(res, 404, { error: "Not found" });
}

async function readJson(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }

  if (chunks.length === 0) {
    return {};
  }

  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || "/", "http://localhost");

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    res.end();
    return;
  }

  if (req.method === "GET" && url.pathname === "/health") {
    json(res, 200, {
      service: "industrial-safety-api",
      status: "ok",
      mode: "mock",
    });
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/incidents") {
    json(res, 200, {
      items: incidents,
      total: incidents.length,
    });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/incidents") {
    const payload = await readJson(req);
    const incident = {
      id: `INC-${Date.now()}`,
      title: payload.title || "Untitled incident",
      equipmentId: payload.equipmentId || "unknown_equipment",
      type: payload.type || "near_miss",
      locationZone: payload.locationZone || "unknown_zone",
      status: "draft",
    };
    incidents.unshift(incident);
    json(res, 201, incident);
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/storyboards/generate") {
    const payload = await readJson(req);
    json(res, 202, {
      job: {
        id: "job_storyboard_demo",
        type: "lesson.generate_storyboard",
        status: "completed",
      },
      storyboard: {
        ...demoStoryboard,
        sourceIncidentId: payload.incidentId || incidents[0]?.id,
      },
    });
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/render-jobs/demo") {
    json(res, 200, renderJob);
    return;
  }

  notFound(res);
});

const port = Number(process.env.PORT || 8787);

server.listen(port, () => {
  console.log(`industrial-safety-api listening on http://localhost:${port}`);
});
