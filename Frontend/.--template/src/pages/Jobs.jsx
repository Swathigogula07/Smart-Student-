function Jobs() {
  return (
    <main className="page-shell">
      <section className="card" style={{ padding: '24px' }}>
        <span className="eyebrow">Career opportunities</span>
        <h1>Jobs</h1>
        <p className="subtitle">Explore internships and real-world opportunities that support your next career move.</p>

        <div className="dashboard-grid advanced-grid">
          <article className="stat-card"><div className="stat-label">Internships</div><div className="stat-value">12 open</div><p className="subtitle" style={{ fontSize: '0.92rem' }}>Frontend, data, and product roles.</p></article>
          <article className="stat-card"><div className="stat-label">Mentor match</div><div className="stat-value">94% fit</div><p className="subtitle" style={{ fontSize: '0.92rem' }}>Strong alignment with your goals.</p></article>
          <article className="stat-card"><div className="stat-label">Applications</div><div className="stat-value">5 sent</div><p className="subtitle" style={{ fontSize: '0.92rem' }}>2 interviews scheduled.</p></article>
        </div>

        <article className="card inner-card" style={{ marginTop: '18px' }}>
          <h3>Career insights</h3>
          <p className="subtitle">Use mentor suggestions, interview prep tools, and live opportunities to stay ahead in your job search.</p>
        </article>
      </section>
    </main>
  );
}

export default Jobs;