const test = require('node:test');
const assert = require('node:assert/strict');

async function call(path, options = {}) {
  const response = await fetch(`http://127.0.0.1:5000${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const body = await response.text();
  return { response, body: body ? JSON.parse(body) : null };
}

test('register and login endpoints should work', async () => {
  const email = `test-${Date.now()}@example.com`;

  const register = await call('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      name: 'Test User',
      email,
      password: 'Password123!',
      role: 'Student',
    }),
  });

  assert.equal(register.response.status, 201);
  assert.equal(register.body.success, true);
  assert.equal(register.body.user.email, email);

  const login = await call('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password: 'Password123!' }),
  });

  assert.equal(login.response.status, 200);
  assert.equal(login.body.success, true);
  assert.equal(login.body.user.email, email);
});
