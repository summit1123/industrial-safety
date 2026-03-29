export function WorkerLessonPlayerPage() {
  return (
    <div className="page-stack worker-shell">
      <section className="mobile-player">
        <div className="video-frame">
          <span className="status-pill is-success">Captions on</span>
          <div className="video-placeholder">
            <p>36-second lesson preview</p>
            <small>Hazard setup - unsafe precursor - correct method</small>
          </div>
        </div>

        <div className="worker-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Worker Lesson Player</p>
              <h3>Overhead crane boundary lesson</h3>
            </div>
          </div>
          <div className="stack-list">
            <div className="info-chip">Language: Korean</div>
            <div className="info-chip">Assignment: Today before shift start</div>
            <div className="message-box">
              <strong>Key hazard</strong>
              <p>Do not enter a suspended-load boundary before spotter confirmation.</p>
            </div>
            <div className="message-box is-success">
              <strong>Correct method</strong>
              <p>Verify markings, wait for clearance, then resume the lift sequence.</p>
            </div>
          </div>
          <button className="primary-button">Mark lesson complete</button>
        </div>
      </section>
    </div>
  );
}
