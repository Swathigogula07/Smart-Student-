const navItems = [
  { label: 'Dashboard', path: '/student' },
  { label: 'Courses', path: '/courses' },
  { label: 'Assignments', path: '/assignments' },
  { label: 'Jobs', path: '/jobs' },
  { label: 'Trainer', path: '/trainer' },
  { label: 'Admin', path: '/admin' },
];

function Sidebar() {
  return (
    <aside className="sidebar-card">
      <div>
        <p className="eyebrow">Menu</p>
        <h3 style={{ marginTop: '8px', color: '#111827' }}>Student System</h3>
        <p className="subtitle" style={{ fontSize: '0.95rem' }}>Everything needed to manage learning and growth.</p>
      </div>

      <nav className="nav-list">
        {navItems.map((item) => (
          <a key={item.label} className="nav-link" href={item.path}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="mini-card">
        <p className="stat-label">This week</p>
        <div className="stat-value">4 tasks due</div>
        <p className="subtitle" style={{ fontSize: '0.92rem', marginTop: '6px' }}>Stay ahead with your learning dashboard.</p>
      </div>
    </aside>
  );
}

export default Sidebar;
