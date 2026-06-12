function Assignments() {
  return (
    <main className="page-shell">
      <section className="card" style={{ padding: '24px' }}>
        <span className="eyebrow">Assignments</span>
        <h1>Assignments</h1>
        <p className="subtitle">Track deadlines, submissions, and reminders with a clean task view.</p>

        <div className="content-grid two-column">
          <article className="card inner-card">
            <h3>Pending tasks</h3>
            <ul className="list-stack">
              <li>Build a React dashboard — Due today</li>
              <li>Submit SQL practice sheet — Due tomorrow</li>
            </ul>
          </article>
          <article className="card inner-card">
            <h3>Submission status</h3>
            <ul className="list-stack">
              <li>2 submitted on time</li>
              <li>1 needs revision</li>
              <li>1 upcoming</li>
            </ul>
          </article>
        </div>

        <article className="card inner-card" style={{ marginTop: '18px' }}>
          <h3>Reminder center</h3>
          <p className="subtitle">Set review reminders, connect to your calendar, and track assignment urgency in one place.</p>
        </article>
      </section>
    </main>
  );
}

export default Assignments;