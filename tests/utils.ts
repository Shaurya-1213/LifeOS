export const API_BASE_URL = process.env.API_BASE_URL || 'http://127.0.0.1:5000/api/v1';

export interface TestResult {
  suite: string;
  name: string;
  passed: boolean;
  error?: string;
  durationMs: number;
}

export async function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

export async function request(
  endpoint: string,
  options: {
    method?: string;
    token?: string;
    workspaceId?: string;
    headers?: Record<string, string>;
    body?: any;
  } = {}
) {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (options.token) {
    headers['Authorization'] = `Bearer ${options.token}`;
  }

  if (options.workspaceId) {
    headers['x-workspace-id'] = options.workspaceId;
  }

  const response = await fetch(url, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const status = response.status;
  let data: any;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  const resHeaders: Record<string, string> = {};
  response.headers.forEach((val, key) => {
    resHeaders[key.toLowerCase()] = val;
  });

  return { status, data, ok: response.ok, headers: resHeaders };
}
