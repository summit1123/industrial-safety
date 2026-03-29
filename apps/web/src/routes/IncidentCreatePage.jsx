import { useMemo, useState } from "react";

const initialForm = {
  title: "",
  narrative: "",
  equipment: "",
  location: "",
  hazard: "",
  control: "",
};

export function IncidentCreatePage() {
  const [form, setForm] = useState(initialForm);
  const requiredFields = ["title", "narrative", "equipment", "hazard", "control"];

  const missingFields = useMemo(
    () => requiredFields.filter((field) => !form[field].trim()),
    [form],
  );

  function updateField(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <p className="eyebrow">Incident Intake</p>
          <h3>Log new incident</h3>
          <p className="section-copy">
            This route is already shaped for the MVP contract: incident input first, storyboard generation second,
            render only after structured review.
          </p>
        </div>
        <div className="header-actions">
          <span className={`status-pill${missingFields.length ? " is-blocked" : " is-success"}`}>
            {missingFields.length ? `${missingFields.length} missing fields` : "ready for storyboard"}
          </span>
        </div>
      </section>

      <section className="two-column-grid is-form">
        <article className="panel">
          <div className="form-grid">
            <label>
              Incident headline
              <input name="title" value={form.title} onChange={updateField} placeholder="Crane load path entered" />
            </label>
            <label>
              Equipment
              <input name="equipment" value={form.equipment} onChange={updateField} placeholder="Overhead crane" />
            </label>
            <label>
              Location zone
              <input name="location" value={form.location} onChange={updateField} placeholder="Dry Dock A" />
            </label>
            <label className="is-wide">
              Detailed observation
              <textarea
                name="narrative"
                value={form.narrative}
                onChange={updateField}
                rows="5"
                placeholder="Describe what happened before the unsafe moment."
              />
            </label>
            <label>
              Key hazard
              <textarea
                name="hazard"
                value={form.hazard}
                onChange={updateField}
                rows="4"
                placeholder="Worker entered suspended-load boundary."
              />
            </label>
            <label>
              Correct control
              <textarea
                name="control"
                value={form.control}
                onChange={updateField}
                rows="4"
                placeholder="Spotter clearance and boundary verification before lift."
              />
            </label>
          </div>
        </article>

        <aside className="panel panel-compact">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Action Sidebar</p>
              <h3>Submission state</h3>
            </div>
          </div>
          <div className="stack-list">
            <div className="info-chip">Voice note upload - pending wiring</div>
            <div className="info-chip">Media upload - pending wiring</div>
            <div className="info-chip">Save draft - frontend ready</div>
          </div>
          <button className="primary-button" disabled={missingFields.length > 0}>
            Generate storyboard draft
          </button>
          {missingFields.length > 0 ? (
            <div className="message-box is-error">
              <strong>Blocked</strong>
              <p>Complete required fields before generating a storyboard.</p>
            </div>
          ) : (
            <div className="message-box is-success">
              <strong>Ready</strong>
              <p>The form contains the minimum data needed for scene-based draft generation.</p>
            </div>
          )}
        </aside>
      </section>
    </div>
  );
}
