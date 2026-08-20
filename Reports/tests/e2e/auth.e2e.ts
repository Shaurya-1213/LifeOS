import { request, assert, TestResult } from '../utils';

export async function runAuthTests(): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Authentication & Session E2E';

  // Test 1: Protected route without token returns 401
  const t1Start = Date.now();
  try {
    const res = await request('/dashboard');
    assert(res.status === 401, `Expected 401 Unauthorized, got ${res.status}`);
    results.push({ suite, name: 'Protected routes reject unauthenticated requests (401)', passed: true, durationMs: Date.now() - t1Start });
  } catch (err: any) {
    results.push({ suite, name: 'Protected routes reject unauthenticated requests (401)', passed: false, error: err.message, durationMs: Date.now() - t1Start });
  }

  // Test 2: Invalid credentials login fails
  const t2Start = Date.now();
  try {
    const res = await request('/auth/login', {
      method: 'POST',
      body: { email: 'invalid_user@lifeos.com', password: 'wrongpassword' }
    });
    assert(res.status === 401 || res.status === 400 || res.status === 404, `Expected auth failure status, got ${res.status}`);
    results.push({ suite, name: 'Invalid credentials reject login attempt', passed: true, durationMs: Date.now() - t2Start });
  } catch (err: any) {
    results.push({ suite, name: 'Invalid credentials reject login attempt', passed: false, error: err.message, durationMs: Date.now() - t2Start });
  }

  // Test 3: Valid login succeeds and returns JWT
  const t3Start = Date.now();
  let authToken = '';
  try {
    const res = await request('/auth/login', {
      method: 'POST',
      body: { email: 'admin@lifeos.com', password: 'password123' }
    });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    assert(!!res.data?.data?.token, 'Expected JWT access token in response');
    authToken = res.data.data.token;
    results.push({ suite, name: 'Valid credentials return JWT token and user session', passed: true, durationMs: Date.now() - t3Start });
  } catch (err: any) {
    results.push({ suite, name: 'Valid credentials return JWT token and user session', passed: false, error: err.message, durationMs: Date.now() - t3Start });
  }

  // Test 4: Authenticated user profile lookup
  const t4Start = Date.now();
  try {
    const res = await request('/auth/me', { token: authToken });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    assert(res.data?.data?.email === 'admin@lifeos.com', `Expected email admin@lifeos.com, got ${res.data?.data?.email}`);
    results.push({ suite, name: 'Session verification restores user profile with Bearer token', passed: true, durationMs: Date.now() - t4Start });
  } catch (err: any) {
    results.push({ suite, name: 'Session verification restores user profile with Bearer token', passed: false, error: err.message, durationMs: Date.now() - t4Start });
  }

  return results;
}
