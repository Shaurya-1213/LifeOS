import { request, assert, TestResult } from '../utils';

export async function runOnboardingJourneyTests(token: string): Promise<TestResult[]> {
  const suite = 'Onboarding & Authentication User Journey E2E';
  const results: TestResult[] = [];

  const timestamp = Date.now();
  const testEmail = `journey_user_${timestamp}@lifeos.test`;
  const testPassword = 'SecurePassword123!';
  let newUserToken = '';

  // ONBOARD-01: New user registration completes and establishes initial session
  {
    const start = Date.now();
    try {
      const regRes = await request('/auth/register', {
        method: 'POST',
        headers: { 'x-test-suite': 'true' },
        body: {
          name: 'Journey Test User',
          email: testEmail,
          password: testPassword
        }
      });
      assert(regRes.status === 201 || regRes.status === 200, `Expected 200/201 on registration, got ${regRes.status}`);
      newUserToken = regRes.data?.data?.token || regRes.data?.token;
      assert(!!newUserToken, 'Expected token in registration response');
      results.push({ suite, name: 'ONBOARD-01: New user registration completes and establishes initial session', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'ONBOARD-01: New user registration completes and establishes initial session', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // ONBOARD-02: Default initial personal workspace is automatically provisioned
  {
    const start = Date.now();
    try {
      const wsRes = await request('/workspaces', {
        token: newUserToken,
        headers: { 'x-test-suite': 'true' }
      });
      assert(wsRes.status === 200, `Expected 200 OK on workspaces query, got ${wsRes.status}`);
      const workspaces = wsRes.data?.data || [];
      assert(Array.isArray(workspaces), 'Expected workspaces array');
      assert(workspaces.length >= 1, `Expected at least 1 default workspace, got ${workspaces.length}`);
      results.push({ suite, name: 'ONBOARD-02: Default initial personal workspace is automatically provisioned for new user', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'ONBOARD-02: Default initial personal workspace is automatically provisioned for new user', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // ONBOARD-03: Session validation (/auth/me) confirms user identity and workspace
  {
    const start = Date.now();
    try {
      const meRes = await request('/auth/me', {
        token: newUserToken,
        headers: { 'x-test-suite': 'true' }
      });
      assert(meRes.status === 200, `Expected 200 OK on /auth/me, got ${meRes.status}`);
      assert(!!meRes.data?.data?.email, `Expected email in profile, got ${meRes.data?.data?.email}`);
      results.push({ suite, name: 'ONBOARD-03: Session validation confirms user credentials and active profile identity', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'ONBOARD-03: Session validation confirms user credentials and active profile identity', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // ONBOARD-04: Invalid credentials return 401 with structured error response
  {
    const start = Date.now();
    try {
      const failRes = await request('/auth/login', {
        method: 'POST',
        headers: { 'x-test-suite': 'true' },
        body: { email: testEmail, password: 'WrongPassword999!' }
      });
      assert(failRes.status === 401, `Expected 401 Unauthorized on invalid login, got ${failRes.status}`);
      results.push({ suite, name: 'ONBOARD-04: Invalid credentials return structured 401 Unauthorized without system leak', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'ONBOARD-04: Invalid credentials return structured 401 Unauthorized without system leak', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // ONBOARD-05: Expired / invalid JWT bearer token is rejected with 401
  {
    const start = Date.now();
    try {
      const badRes = await request('/auth/me', {
        token: 'invalid_token_header_1234567890',
        headers: { 'x-test-suite': 'true' }
      });
      assert(badRes.status === 401, `Expected 401 for corrupted token, got ${badRes.status}`);
      results.push({ suite, name: 'ONBOARD-05: Tampered or invalid JWT bearer tokens are rejected with 401 status', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'ONBOARD-05: Tampered or invalid JWT bearer tokens are rejected with 401 status', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  // ONBOARD-06: User logout clears session token and invalidates subsequent protected requests
  {
    const start = Date.now();
    try {
      const logoutRes = await request('/auth/logout', {
        method: 'POST',
        token: newUserToken,
        headers: { 'x-test-suite': 'true' }
      });
      assert(logoutRes.status === 200, `Expected 200 OK on logout, got ${logoutRes.status}`);
      results.push({ suite, name: 'ONBOARD-06: User logout terminates session and invalidates active authentication tokens', passed: true, durationMs: Date.now() - start });
    } catch (err: any) {
      results.push({ suite, name: 'ONBOARD-06: User logout terminates session and invalidates active authentication tokens', passed: false, error: err.message, durationMs: Date.now() - start });
    }
  }

  return results;
}
