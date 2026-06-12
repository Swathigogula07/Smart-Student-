function Courses() {
  return (
    <main className="page-shell">
      <section className="card" style={{ padding: '24px' }}>
        <span className="eyebrow">Course library</span>
        <h1>Professional learning programs</h1>
        <p className="subtitle">Browse your curriculum, progress, and upcoming modules with a refined and structured learning experience.</p>

        <div className="dashboard-grid advanced-grid">
          <article className="stat-card glow-card"><div className="stat-label">Frontend</div><div className="stat-value">React & UI</div><p className="subtitle" style={{ fontSize: '0.92rem' }}>8 lessons · 82% progress</p></article>
          <article className="stat-card"><div className="stat-label">Backend</div><div className="stat-value">APIs & Databases</div><p className="subtitle" style={{ fontSize: '0.92rem' }}>6 lessons · 63% progress</p></article>
          <article className="stat-card"><div className="stat-label">AI Skills</div><div className="stat-value">Prompt & Models</div><p className="subtitle" style={{ fontSize: '0.92rem' }}>4 lessons · 91% progress</p></article>
        </div>

        <article className="card inner-card" style={{ marginTop: '18px' }}>
          <h3>Technology focus</h3>
          <p className="subtitle">The platform combines modern frontend, backend, and data technologies for a complete learning experience.</p>
          <div className="tech-grid" style={{ marginTop: '10px' }}>
            <span className="tech-chip">React</span>
            <span className="tech-chip">Vite</span>
            <span className="tech-chip">Node.js</span>
            <span className="tech-chip">Express</span>
            <span className="tech-chip">MongoDB</span>
            <span className="tech-chip">Cloud APIs</span>
            <span className="tech-chip">JWT Auth</span>
            <span className="tech-chip">AI Tools</span>
          </div>
        </article>

        <div className="content-grid three-column">
          <article className="card inner-card">
            <h3>Recommended path</h3>
            <p className="subtitle">Continue your next module and unlock new practice labs to strengthen your skills.</p>
            <div className="chip-row" style={{ marginTop: '10px' }}>
              <span className="chip chip-blue">AI labs</span>
              <span className="chip chip-green">Practice tests</span>
              <span className="chip chip-purple">Live sessions</span>
            </div>
          </article>
          <article className="card inner-card">
            <h3>Learning focus</h3>
            <ul className="list-stack">
              <li>Build stronger project execution habits.</li>
              <li>Improve milestone planning and review quality.</li>
              <li>Strengthen practical industry-ready skills.</li>
            </ul>
          </article>
          <article className="card inner-card">
            <h3>Next milestone</h3>
            <p className="subtitle">Complete the next module to unlock the next advanced challenge and mentor feedback session.</p>
            <button className="button button-primary" type="button" style={{ marginTop: '10px' }}>Continue learning</button>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Courses;