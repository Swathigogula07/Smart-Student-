import { useEffect, useMemo, useState } from 'react';

function StudentDashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const storedUser = JSON.parse(localStorage.getItem('smart-student-user') || 'null');
      setUser(storedUser);
    } catch {
      setUser(null);
    }
  }, []);

  const displayName = useMemo(() => user?.name?.trim() || 'Student', [user]);
  const initials = useMemo(() => {
    if (!user?.name) return 'ST';

    return user.name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase();
  }, [user]);

  return (
    <main className="page-shell">
      <section className="card" style={{ padding: '24px' }}>
        <span className="eyebrow">Student dashboard</span>
        <h1>Welcome back, {displayName}</h1>
        <p className="subtitle">You are up to date with your courses, assignments, and career milestones. This workspace now includes live learning insights, mentor-ready actions, and a smarter weekly plan.</p>
        <div className="chip-row" style={{ marginTop: '10px' }}>
          <span className="chip chip-green">Signed in as {user?.email || 'student'}</span>
          <span className="chip chip-blue">Role: {user?.role || 'Student'}</span>
          <span className="chip chip-purple">Profile: {initials}</span>
        </div>

        <article className="card hero-spotlight" style={{ marginTop: '18px' }}>
          <div>
            <p className="eyebrow">AI learning pulse</p>
            <h2 style={{ marginTop: '10px' }}>Your learning system is performing at a premium level.</h2>
            <p className="subtitle">Stay ahead with a unified view of assignments, mentor guidance, project reviews, and skill quizzes.</p>
            <div className="chip-row">
              <span className="chip chip-green">Smart insights</span>
              <span className="chip chip-blue">Mentor support</span>
              <span className="chip chip-purple">Career readiness</span>
            </div>
            <div className="action-stack action-inline" style={{ marginTop: '14px' }}>
              <button className="button button-primary" type="button">Open learning plan</button>
              <button className="button" type="button" style={{ background: '#111827', color: '#eff6ff', border: '1px solid #334155' }}>Book mentor session</button>
            </div>
          </div>
          <article className="stat-card glow-card mini-analytics">
            <div className="stat-label">Today’s momentum</div>
            <div className="stat-value">91% focus</div>
            <p className="subtitle" style={{ fontSize: '0.92rem' }}>3 high-priority items are ready and your completion rate is trending upward.</p>
            <div className="metric-row">
              <span>Quiz score 88%</span>
              <span>Mentor response 2h</span>
              <span>Skill growth +12%</span>
            </div>
          </article>
        </article>

        <div className="dashboard-grid advanced-grid">
          <article className="stat-card glow-card"><div className="stat-label">Learning streak</div><div className="stat-value">18 days</div><p className="subtitle" style={{ fontSize: '0.92rem' }}>Keep your streak alive with one daily lesson.</p></article>
          <article className="stat-card"><div className="stat-label">Course completion</div><div className="stat-value">74%</div><div className="progress-bar"><span style={{ width: '74%' }} /></div></article>
          <article className="stat-card"><div className="stat-label">Assignments due</div><div className="stat-value">3 pending</div><p className="subtitle" style={{ fontSize: '0.92rem' }}>2 due today · 1 this week</p></article>
          <article className="stat-card"><div className="stat-label">Profile score</div><div className="stat-value">92%</div><div className="progress-bar"><span style={{ width: '92%' }} /></div></article>
        </div>

        <div className="content-grid three-column">
          <article className="card inner-card">
            <h3>Upcoming learning</h3>
            <ul className="list-stack timeline-list">
              <li><strong>10:30 AM</strong> — AI Fundamentals workshop</li>
              <li><strong>1:00 PM</strong> — Data Analytics Lab</li>
              <li><strong>4:30 PM</strong> — Career readiness review</li>
            </ul>
          </article>
          <article className="card inner-card">
            <h3>Performance insights</h3>
            <ul className="list-stack">
              <li>Completed 3 modules this week</li>
              <li>Average quiz score improved to 88%</li>
              <li>Mentor feedback rated highly on clarity</li>
            </ul>
          </article>
          <article className="card inner-card">
            <h3>Recommended next steps</h3>
            <ul className="list-stack">
              <li>Join the project review session</li>
              <li>Attempt the skill quiz before Friday</li>
              <li>Review your roadmap for career growth</li>
            </ul>
          </article>
        </div>

        <div className="content-grid two-column">
          <article className="card inner-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
              <h3>Today’s focus</h3>
              <span className="eyebrow">Active</span>
            </div>
            <div className="chip-row">
              <button className="chip chip-green" type="button" style={{ cursor: 'pointer' }}>Project review • Active</button>
              <button className="chip chip-blue" type="button" style={{ cursor: 'pointer' }}>Mentor call • Booked</button>
              <button className="chip chip-purple" type="button" style={{ cursor: 'pointer' }}>Skill quiz • Live</button>
            </div>
            <div className="feature-grid" style={{ marginTop: '12px' }}>
              <article className="feature-card">
                <h3>Project review</h3>
                <p>Feedback session with your mentor is ready to start.</p>
                <button className="button button-primary" type="button" style={{ marginTop: '10px' }}>Start review</button>
              </article>
              <article className="feature-card">
                <h3>Mentor call</h3>
                <p>Live call scheduled for 4:30 PM with progress guidance.</p>
                <button className="button" type="button" style={{ marginTop: '10px', background: '#111827', color: '#eff6ff', border: '1px solid #334155' }}>Join call</button>
              </article>
              <article className="feature-card">
                <h3>Skill quiz</h3>
                <p>12-question challenge is live and ready for you to attempt.</p>
                <button className="button button-primary" type="button" style={{ marginTop: '10px' }}>Start quiz</button>
              </article>
            </div>
          </article>
          <article className="card inner-card">
            <h3>Advanced actions</h3>
            <div className="action-stack">
              <button className="button button-primary" type="button">Open project review</button>
              <button className="button" type="button" style={{ background: '#111827', color: '#eff6ff', border: '1px solid #334155' }}>Schedule mentor call</button>
              <button className="button button-primary" type="button">Launch skill quiz</button>
              <button className="button" type="button" style={{ background: 'linear-gradient(135deg, #1f2937, #111827)', color: '#eff6ff', border: '1px solid #334155' }}>Export progress report</button>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

export default StudentDashboard;