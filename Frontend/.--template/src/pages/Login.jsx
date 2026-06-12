import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const readResponse = async (response) => {
    const text = await response.text();

    if (!text) {
      return {};
    }

    try {
      return JSON.parse(text);
    } catch {
      return { message: text };
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await readResponse(response);

      if (!response.ok) {
        throw new Error(data.message || 'Login failed.');
      }

      localStorage.setItem('smart-student-token', data.token);
      localStorage.setItem('smart-student-user', JSON.stringify(data.user));
      navigate('/student');
    } catch (error) {
      const fallbackMessage = error.message || 'Unable to sign in right now.';
      const message = fallbackMessage.includes('Failed to fetch')
        ? 'Unable to reach the server. Make sure the backend is running on port 5000 and try again.'
        : fallbackMessage;

      setMessage(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-shell">
      <section className="hero-card">
        <article>
          <span className="pro-badge">Smart Student Hub Pro</span>
          <h1>One premium command center for learning, growth, and guidance.</h1>
          <p className="subtitle">
            A refined workspace for courses, assignments, mentor support, and progress tracking — built to feel modern, clear, and high-performing.
          </p>
          <div className="highlight-grid" style={{ marginTop: '16px' }}>
            <article className="highlight-box"><strong>Live progress</strong><span>Track course completion in real time.</span></article>
            <article className="highlight-box"><strong>Mentor-ready</strong><span>Coordinate reviews and call sessions with ease.</span></article>
            <article className="highlight-box"><strong>Smart analytics</strong><span>Keep an eye on performance and readiness.</span></article>
          </div>
          <div className="feature-grid">
            <article className="feature-card"><h3>Course Hub</h3><p>Stay on top of your curriculum with a clear learning view.</p></article>
            <article className="feature-card"><h3>Task Tracking</h3><p>Monitor deadlines, submissions, and daily momentum.</p></article>
            <article className="feature-card"><h3>Career Path</h3><p>Access opportunities designed to support your next step.</p></article>
          </div>

          <article className="card inner-card" style={{ marginTop: '16px' }}>
            <h3>Technology stack</h3>
            <p className="subtitle" style={{ marginTop: '6px' }}>Built with modern tools for a fast, secure, and scalable student platform.</p>
            <div className="tech-grid" style={{ marginTop: '10px' }}>
              <span className="tech-chip">React 19</span>
              <span className="tech-chip">Vite</span>
              <span className="tech-chip">Node.js</span>
              <span className="tech-chip">Express</span>
              <span className="tech-chip">MongoDB</span>
              <span className="tech-chip">REST API</span>
              <span className="tech-chip">JWT</span>
              <span className="tech-chip">AI Ready</span>
            </div>
          </article>
        </article>

        <aside className="auth-panel">
          <span className="premium-pill">Welcome back</span>
          <h2 style={{ marginTop: '10px', fontSize: '1.5rem' }}>Sign in to your portal</h2>
          <p className="subtitle">Use your student email to continue to your workspace.</p>

          <form className="form-grid" onSubmit={handleSubmit}>
            <input className="input-field" type="email" name="email" placeholder="Email address" value={formData.email} onChange={handleChange} required />
            <input className="input-field" type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
            <button className="button button-primary" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Log in'}</button>
          </form>

          {message ? <p className="subtitle" style={{ color: '#fecaca', marginTop: '10px' }}>{message}</p> : null}

          <div className="inline-row">
            <span>New here?</span>
            <a className="muted-link" href="/register">Create account</a>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default Login;