const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export class ApiError extends Error {
  constructor(status, message, detail) {
    super(message);
    this.status = status;
    this.detail = detail;
    this.name = "ApiError";
  }
}

export async function api(path, init) {
  const res = await fetch(`${API_URL}${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    ...init,
  });
  if (!res.ok) {
    let message = `${res.status} ${res.statusText}`;
    let detail = undefined;
    try {
      const body = await res.json();
      if (body?.detail !== undefined) {
        detail = body.detail;
        if (typeof body.detail === "string") {
          message = body.detail;
        } else if (body.detail && typeof body.detail === "object") {
          message = body.detail.conflict ?? body.detail.message ?? message;
        }
      }
    } catch {
      /* ignore non-JSON error body */
    }
    throw new ApiError(res.status, message, detail);
  }
  return res.json();
}
