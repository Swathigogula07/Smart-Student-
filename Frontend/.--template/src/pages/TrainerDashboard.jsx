function TrainerDashboard() {
  return (
    <main className="page-shell">
      <section className="card" style={{ padding: '24px' }}>
        <span className="eyebrow">Trainer workspace</span>
        <h1>Trainer Dashboard</h1>
        <p className="subtitle">Review sessions, feedback, and weekly student progress with a clear overview.</p>

        <div className="dashboard-grid advanced-grid">
          <article className="stat-card"><div className="stat-label">Students</div><div className="stat-value">48 active</div></article>
          <article className="stat-card"><div className="stat-label">Feedback</div><div className="stat-value">18 new</div></article>
          <article className="stat-card"><div className="stat-label">Sessions</div><div className="stat-value">6 this week</div></article>
        </div>
      </section>
    </main>
  );
}

export default TrainerDashboard;