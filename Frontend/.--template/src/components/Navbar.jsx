import { useEffect, useMemo, useState } from 'react';

function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const storedUser = JSON.parse(localStorage.getItem('smart-student-user') || 'null');
      setUser(storedUser);
    } catch {
      setUser(null);
    }
  }, []);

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
    <header className="topbar">
      <div>
        <p className="eyebrow">Smart Student Hub</p>
        <h2 style={{ marginTop: '6px', fontSize: '1.1rem' }}>Modern learning dashboard</h2>
      </div>
      <div className="topbar-actions">
        <nav className="topnav-links" aria-label="Top quick links">
          <a className="topnav-link" href="/">Login</a>
          <a className="topnav-link" href="/register">Register</a>
          <a className="topnav-link" href="/courses">Courses</a>
        </nav>
        <input className="input-field topbar-search" type="search" placeholder="Search courses, tasks, jobs..." />
        <button className="button button-primary topbar-button" type="button">+ New</button>
        <div className="profile-chip" title={user ? `${user.name} (${user.role})` : 'Guest'}>{initials}</div>
      </div>
    </header>
  );
}

export default Navbar;


