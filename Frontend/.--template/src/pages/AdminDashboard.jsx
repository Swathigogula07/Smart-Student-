function AdminDashboard() {
  return (
    <main className="page-shell">
      <section className="card" style={{ padding: '24px' }}>
        <span className="eyebrow">Admin control</span>
        <h1>Admin Dashboard</h1>
        <p className="subtitle">Monitor platform activity, user enrollment, and operational reports in one place.</p>

        <div className="dashboard-grid advanced-grid">
          <article className="stat-card"><div className="stat-label">Enrolled users</div><div className="stat-value">1,248</div></article>
          <article className="stat-card"><div className="stat-label">Active systems</div><div className="stat-value">97.8%</div></article>
          <article className="stat-card"><div className="stat-label">Support tickets</div><div className="stat-value">14 open</div></article>
        </div>
      </section>
    </main>
  );
}

export default AdminDashboard;