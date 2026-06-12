import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Student' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const readResponse = async (response) => {
    const contentType = response.headers.get('content-type') || '';
    const text = await response.text();

    if (!text) {
      return {};
    }

    if (contentType.includes('application/json')) {
      try {
        return JSON.parse(text);
      } catch {
        return { message: 'Received invalid JSON from the server.' };
      }
    }

    const trimmed = text.trim();
    if (trimmed.startsWith('<')) {
      return { message: 'Unexpected server response. Please try again later.' };
    }

    return { message: text };
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await readResponse(response);

      if (!response.ok) {
        throw new Error(data.message || `Registration failed (${response.status}).`);
      }

      localStorage.setItem('smart-student-token', data.token);
      localStorage.setItem('smart-student-user', JSON.stringify(data.user));
      navigate('/student');
    } catch (error) {
      const fallbackMessage = error.message || 'Unable to create account right now.';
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
          <span className="pro-badge">Create your professional account</span>
          <h1>Begin your student journey with a polished, role-ready portal.</h1>
          <p className="subtitle">Set up your profile and access a smart system designed to support learning, progress, and career growth from day one.</p>
          <div className="highlight-grid" style={{ marginTop: '16px' }}>
            <article className="highlight-box"><strong>Fast onboarding</strong><span>Simple, guided steps for your first sign-in.</span></article>
            <article className="highlight-box"><strong>Flexible roles</strong><span>Student, trainer, and admin options in one hub.</span></article>
            <article className="highlight-box"><strong>Trusted access</strong><span>Secure, streamlined entry to your learning system.</span></article>
          </div>
          <div className="feature-grid">
            <article className="feature-card"><h3>Fast onboarding</h3><p>Sign up quickly with a clean, guided form.</p></article>
            <article className="feature-card"><h3>Role-ready</h3><p>Choose the role that fits your learning journey.</p></article>
            <article className="feature-card"><h3>Unified hub</h3><p>Access every learning module from one polished interface.</p></article>
          </div>
        </article>

        <aside className="auth-panel">
          <span className="premium-pill">Register</span>
          <h2 style={{ marginTop: '10px', fontSize: '1.5rem' }}>Create your account</h2>
          <p className="subtitle">Join students, trainers, and admins in one system.</p>

          <form className="form-grid" onSubmit={handleSubmit}>
            <input className="input-field" type="text" name="name" placeholder="Full name" value={formData.name} onChange={handleChange} required />
            <input className="input-field" type="email" name="email" placeholder="Email address" value={formData.email} onChange={handleChange} required />
            <input className="input-field" type="password" name="password" placeholder="Create password" value={formData.password} onChange={handleChange} required />
            <select className="input-field" name="role" value={formData.role} onChange={handleChange}>
              <option value="Student">Student</option>
              <option value="Trainer">Trainer</option>
              <option value="Admin">Admin</option>
            </select>
            <button className="button button-primary" type="submit" disabled={loading}>{loading ? 'Creating account...' : 'Create account'}</button>
          </form>

          {message ? <p className="subtitle" style={{ color: '#fecaca', marginTop: '10px' }}>{message}</p> : null}

          <div className="inline-row">
            <span>Already joined?</span>
            <a className="muted-link" href="/">Sign in</a>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default Register;