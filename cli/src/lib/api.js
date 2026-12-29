import { readConfig } from "./config.js";

export class CliApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
    this.name = "CliApiError";
  }
}

export async function api(path, init) {
  const cfg = readConfig();
  const headers = {
    "Content-Type": "application/json",
    ...init?.headers,
  };
  const needsAuth = init?.auth !== false;
  if (needsAuth) {
    if (!cfg.token) {
      throw new CliApiError(401, 'Not authenticated. Run "osh login" first.');
    }
    headers["Authorization"] = `Bearer ${cfg.token}`;
  }

  const res = await fetch(`${cfg.apiUrl}${path}`, { ...init, headers });
  if (!res.ok) {
    let detail = `${res.status} ${res.statusText}`;
    try {
      const body = await res.json();
      if (body?.detail) detail = body.detail;
    } catch {
      /* non-JSON error body */
    }
    throw new CliApiError(res.status, detail);
  }
  return await res.json();
}
