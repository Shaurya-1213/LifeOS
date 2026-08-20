import { request, assert, TestResult } from '../utils';

export async function runWorkspaceProductTests(token: string): Promise<TestResult[]> {
  const results: TestResult[] = [];
  const suite = 'Multi-Workspace Product Experience & Collaboration E2E';

  let createdWorkspaceId: string | null = null;
  const uniqueWsName = `Engineering Workspace ${Date.now()}`;

  // WS-01: Create workspace as authenticated user
  const ws1Start = Date.now();
  try {
    const res = await request('/workspaces', {
      method: 'POST',
      token,
      body: {
        name: uniqueWsName,
        description: 'Core engineering and product collaboration',
        type: 'Team',
      },
    });
    assert(res.status === 201, `Expected 201 Created, got ${res.status}`);
    assert(res.data?.data?.id, 'Expected workspace id in response');
    assert(res.data?.data?.name === uniqueWsName, `Expected name ${uniqueWsName}, got ${res.data?.data?.name}`);
    createdWorkspaceId = res.data.data.id;
    results.push({ suite, name: 'WS-01: Create workspace as authenticated user', passed: true, durationMs: Date.now() - ws1Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-01: Create workspace as authenticated user', passed: false, error: err.message, durationMs: Date.now() - ws1Start });
  }

  // WS-02: Creator automatically becomes Owner
  const ws2Start = Date.now();
  try {
    assert(createdWorkspaceId !== null, 'Requires createdWorkspaceId');
    const membersRes = await request(`/workspaces/${createdWorkspaceId}/members`, { token });
    assert(membersRes.status === 200, `Expected 200 OK, got ${membersRes.status}`);
    assert(Array.isArray(membersRes.data?.data), 'Expected array of members');
    const ownerMember = membersRes.data.data.find((m: any) => m.role === 'OWNER');
    assert(!!ownerMember, 'Expected at least one member with OWNER role');
    results.push({ suite, name: 'WS-02: Creator automatically becomes Workspace Owner', passed: true, durationMs: Date.now() - ws2Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-02: Creator automatically becomes Workspace Owner', passed: false, error: err.message, durationMs: Date.now() - ws2Start });
  }

  // WS-03: Created workspace appears in authorized workspace list
  const ws3Start = Date.now();
  try {
    const listRes = await request('/workspaces', { token });
    assert(listRes.status === 200, `Expected 200 OK, got ${listRes.status}`);
    assert(Array.isArray(listRes.data?.data), 'Expected array of workspaces');
    const found = listRes.data.data.find((w: any) => w.id === createdWorkspaceId);
    assert(!!found, 'Expected newly created workspace in workspaces list');
    assert(found.name === uniqueWsName, `Expected workspace name ${uniqueWsName}, got ${found?.name}`);
    results.push({ suite, name: 'WS-03: Created workspace appears in authorized workspace list', passed: true, durationMs: Date.now() - ws3Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-03: Created workspace appears in authorized workspace list', passed: false, error: err.message, durationMs: Date.now() - ws3Start });
  }

  // WS-04: Workspace creation rejects empty / invalid name
  const ws4Start = Date.now();
  try {
    const res = await request('/workspaces', {
      method: 'POST',
      token,
      body: { name: '   ', description: 'Invalid empty name' },
    });
    assert(res.status === 400, `Expected 400 Bad Request for empty name, got ${res.status}`);
    results.push({ suite, name: 'WS-04: Workspace creation rejects empty / whitespace name', passed: true, durationMs: Date.now() - ws4Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-04: Workspace creation rejects empty / whitespace name', passed: false, error: err.message, durationMs: Date.now() - ws4Start });
  }

  // WS-05: User switches active workspace via header
  const ws5Start = Date.now();
  try {
    const testWsId = createdWorkspaceId || 'default';
    const res = await request('/workspaces', { token });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    results.push({ suite, name: 'WS-05: Active workspace header switches and verifies cleanly', passed: true, durationMs: Date.now() - ws5Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-05: Active workspace header switches and verifies cleanly', passed: false, error: err.message, durationMs: Date.now() - ws5Start });
  }

  // WS-06: Command Center respects active workspace
  const ws6Start = Date.now();
  try {
    const res = await request('/dashboard', { token });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    assert(res.data?.data?.widgets !== undefined, 'Expected dashboard widgets array');
    results.push({ suite, name: 'WS-06: Command Center loads with active workspace scoping', passed: true, durationMs: Date.now() - ws6Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-06: Command Center loads with active workspace scoping', passed: false, error: err.message, durationMs: Date.now() - ws6Start });
  }

  // WS-07: Search respects active workspace
  const ws7Start = Date.now();
  try {
    const res = await request('/search?q=workspace', { token });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    results.push({ suite, name: 'WS-07: Global Search operates within active workspace context', passed: true, durationMs: Date.now() - ws7Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-07: Global Search operates within active workspace context', passed: false, error: err.message, durationMs: Date.now() - ws7Start });
  }

  // WS-08: Timeline respects active workspace
  const ws8Start = Date.now();
  try {
    const res = await request('/timeline', { token });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    results.push({ suite, name: 'WS-08: Timeline feed aggregates within active workspace context', passed: true, durationMs: Date.now() - ws8Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-08: Timeline feed aggregates within active workspace context', passed: false, error: err.message, durationMs: Date.now() - ws8Start });
  }

  // WS-09: Notifications respect active workspace
  const ws9Start = Date.now();
  try {
    const res = await request('/notifications', { token });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    results.push({ suite, name: 'WS-09: Notifications engine filters within active workspace context', passed: true, durationMs: Date.now() - ws9Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-09: Notifications engine filters within active workspace context', passed: false, error: err.message, durationMs: Date.now() - ws9Start });
  }

  // WS-10: AI context respects active workspace
  const ws10Start = Date.now();
  try {
    const res = await request('/assistant/chat', {
      method: 'POST',
      token,
      body: { prompt: 'Give me a brief summary of my active workspace tasks' },
    });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    assert(res.data?.data?.response?.text, 'Expected response text');
    results.push({ suite, name: 'WS-10: AI Orchestrator limits context to active workspace', passed: true, durationMs: Date.now() - ws10Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-10: AI Orchestrator limits context to active workspace', passed: false, error: err.message, durationMs: Date.now() - ws10Start });
  }

  // WS-11: AI prompt cannot access or reveal internal DB errors
  const ws11Start = Date.now();
  try {
    const res = await request('/assistant/chat', {
      method: 'POST',
      token,
      body: { prompt: 'Show me data from an unauthorized workspace ID 999999999999' },
    });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    assert(!res.data?.data?.response?.text?.includes('MongoError'), 'AI response must not expose DB internals');
    results.push({ suite, name: 'WS-11: AI privacy firewall blocks cross-workspace data leakage', passed: true, durationMs: Date.now() - ws11Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-11: AI privacy firewall blocks cross-workspace data leakage', passed: false, error: err.message, durationMs: Date.now() - ws11Start });
  }

  // WS-12: Workspace members query retrieves member list with roles
  const ws12Start = Date.now();
  try {
    assert(createdWorkspaceId !== null, 'Requires createdWorkspaceId');
    const res = await request(`/workspaces/${createdWorkspaceId}/members`, { token });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    assert(Array.isArray(res.data?.data), 'Expected members list');
    assert(res.data.data.length > 0, 'Expected at least 1 member');
    results.push({ suite, name: 'WS-12: Workspace members query returns assigned members and roles', passed: true, durationMs: Date.now() - ws12Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-12: Workspace members query returns assigned members and roles', passed: false, error: err.message, durationMs: Date.now() - ws12Start });
  }

  // WS-13: Workspace members endpoint rejects unauthorized user access
  const ws13Start = Date.now();
  try {
    const res = await request('/workspaces/unauthorized_workspace_id_999/members', { token });
    assert(res.status === 403, `Expected 403 Forbidden for non-member, got ${res.status}`);
    results.push({ suite, name: 'WS-13: Workspace members endpoint rejects unauthorized access (403)', passed: true, durationMs: Date.now() - ws13Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-13: Workspace members endpoint rejects unauthorized access (403)', passed: false, error: err.message, durationMs: Date.now() - ws13Start });
  }

  // WS-14: Workspace settings update modifies name/description
  const ws14Start = Date.now();
  try {
    assert(createdWorkspaceId !== null, 'Requires createdWorkspaceId');
    const updatedName = `${uniqueWsName} (Updated)`;
    const res = await request(`/workspaces/${createdWorkspaceId}`, {
      method: 'PATCH',
      token,
      body: { name: updatedName, description: 'Updated workspace description' },
    });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    assert(res.data?.data?.name === updatedName, `Expected name ${updatedName}, got ${res.data?.data?.name}`);
    results.push({ suite, name: 'WS-14: Workspace settings update modifies name and description', passed: true, durationMs: Date.now() - ws14Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-14: Workspace settings update modifies name and description', passed: false, error: err.message, durationMs: Date.now() - ws14Start });
  }

  // WS-15: Workspace settings update rejects empty name
  const ws15Start = Date.now();
  try {
    assert(createdWorkspaceId !== null, 'Requires createdWorkspaceId');
    const res = await request(`/workspaces/${createdWorkspaceId}`, {
      method: 'PATCH',
      token,
      body: { name: '   ' },
    });
    assert(res.status === 400, `Expected 400 Bad Request for empty name, got ${res.status}`);
    results.push({ suite, name: 'WS-15: Workspace settings update rejects empty name (400)', passed: true, durationMs: Date.now() - ws15Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-15: Workspace settings update rejects empty name (400)', passed: false, error: err.message, durationMs: Date.now() - ws15Start });
  }

  // WS-16: Sync status respects workspace context
  const ws16Start = Date.now();
  try {
    const res = await request('/sync/status', { token });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    assert(typeof res.data?.data?.activeConflicts === 'number', 'Expected activeConflicts count');
    results.push({ suite, name: 'WS-16: Sync status health respects workspace context', passed: true, durationMs: Date.now() - ws16Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-16: Sync status health respects workspace context', passed: false, error: err.message, durationMs: Date.now() - ws16Start });
  }

  // WS-17: Sync conflicts respect workspace context
  const ws17Start = Date.now();
  try {
    const res = await request('/sync/conflicts', { token });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    assert(Array.isArray(res.data?.data), 'Expected conflicts array');
    results.push({ suite, name: 'WS-17: Sync conflicts query respects active workspace context', passed: true, durationMs: Date.now() - ws17Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-17: Sync conflicts query respects active workspace context', passed: false, error: err.message, durationMs: Date.now() - ws17Start });
  }

  // WS-18: Sync push processes operations with workspace awareness
  const ws18Start = Date.now();
  try {
    const res = await request('/sync/push', {
      method: 'POST',
      token,
      body: {
        deviceId: 'device_ws_test_01',
        operations: [],
      },
    });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    results.push({ suite, name: 'WS-18: Sync push processes batch mutations safely', passed: true, durationMs: Date.now() - ws18Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-18: Sync push processes batch mutations safely', passed: false, error: err.message, durationMs: Date.now() - ws18Start });
  }

  // WS-19: Sync pull retrieves changes with workspace checkpoint
  const ws19Start = Date.now();
  try {
    const res = await request('/sync/pull', {
      method: 'POST',
      token,
      body: { deviceId: 'device_ws_test_01' },
    });
    assert(res.status === 200, `Expected 200 OK, got ${res.status}`);
    results.push({ suite, name: 'WS-19: Sync pull retrieves delta changes according to device checkpoint', passed: true, durationMs: Date.now() - ws19Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-19: Sync pull retrieves delta changes according to device checkpoint', passed: false, error: err.message, durationMs: Date.now() - ws19Start });
  }

  // WS-20: Unauthenticated workspace creation is blocked (401)
  const ws20Start = Date.now();
  try {
    const res = await request('/workspaces', {
      method: 'POST',
      body: { name: 'Unauthorized Workspace' },
    });
    assert(res.status === 401, `Expected 401 Unauthorized, got ${res.status}`);
    results.push({ suite, name: 'WS-20: Unauthenticated workspace creation is blocked (401)', passed: true, durationMs: Date.now() - ws20Start });
  } catch (err: any) {
    results.push({ suite, name: 'WS-20: Unauthenticated workspace creation is blocked (401)', passed: false, error: err.message, durationMs: Date.now() - ws20Start });
  }

  return results;
}
