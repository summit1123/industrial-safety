import { useMemo, useState } from "react";
import { storyboardScenes } from "./mockData";

export function StoryboardEditorPage() {
  const [selectedSceneId, setSelectedSceneId] = useState(storyboardScenes[0].id);
  const [scenes, setScenes] = useState(storyboardScenes);

  const selectedScene = useMemo(
    () => scenes.find((scene) => scene.id === selectedSceneId) || scenes[0],
    [scenes, selectedSceneId],
  );

  const canRender = scenes.every((scene) => scene.safetyMessage && scene.cameraPlan && scene.continuity);

  function patchScene(field, value) {
    setScenes((prev) =>
      prev.map((scene) => (scene.id === selectedSceneId ? { ...scene, [field]: value } : scene)),
    );
  }

  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <p className="eyebrow">Reviewer Console</p>
          <h3>Storyboard editor</h3>
          <p className="section-copy">
            This is the key bridge between incident input and Sora rendering. Scene objects already reflect the
            frame-handoff strategy from the MVP scope.
          </p>
        </div>
        <span className={`status-pill${canRender ? " is-success" : " is-blocked"}`}>
          {canRender ? "render-ready" : "render-blocked"}
        </span>
      </section>

      <section className="three-column-grid">
        <article className="panel panel-compact">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Incident Summary</p>
              <h3>Crane boundary entry</h3>
            </div>
          </div>
          <div className="stack-list">
            <div className="detail-block">
              <span className="detail-label">Source refs</span>
              <p>INC-2401, crane-sop-02, kosha-lift-14</p>
            </div>
            <div className="detail-block">
              <span className="detail-label">Target output</span>
              <p>36-second standard lesson</p>
            </div>
            <div className="detail-block">
              <span className="detail-label">Continuity mode</span>
              <p>Frame handoff with per-scene retry</p>
            </div>
          </div>
        </article>

        <article className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Scenes</p>
              <h3>Ordered sequence</h3>
            </div>
          </div>
          <div className="scene-list">
            {scenes.map((scene) => (
              <button
                key={scene.id}
                type="button"
                className={`scene-card${scene.id === selectedSceneId ? " is-selected" : ""}`}
                onClick={() => setSelectedSceneId(scene.id)}
              >
                <div className="scene-card-header">
                  <strong>{scene.id}</strong>
                  <span>{scene.durationSec}s</span>
                </div>
                <p>{scene.sceneType}</p>
                <small>{scene.safetyMessage}</small>
              </button>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Selected Scene</p>
              <h3>{selectedScene.id}</h3>
            </div>
          </div>
          <div className="form-grid">
            <label>
              Camera plan
              <input value={selectedScene.cameraPlan} onChange={(e) => patchScene("cameraPlan", e.target.value)} />
            </label>
            <label>
              Safety message
              <textarea
                rows="4"
                value={selectedScene.safetyMessage}
                onChange={(e) => patchScene("safetyMessage", e.target.value)}
              />
            </label>
            <label>
              Continuity notes
              <textarea
                rows="4"
                value={selectedScene.continuity}
                onChange={(e) => patchScene("continuity", e.target.value)}
              />
            </label>
          </div>
          <button className="primary-button" disabled={!canRender}>
            Render lesson sequence
          </button>
        </article>
      </section>
    </div>
  );
}
