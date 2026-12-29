import { api } from "@/lib/api-client";

export const fixApi = {
  createSession: (issueId) =>
    api(`/issues/${issueId}/fix/session`, { method: "POST", body: "{}" }),
  getSession: (sid) => api(`/fix/${sid}`),
  getFile: (sid, fid) => api(`/fix/${sid}/files/${fid}`),
  saveFile: (sid, fid, draft_text) =>
    api(`/fix/${sid}/files/${fid}`, {
      method: "PUT",
      body: JSON.stringify({ draft_text }),
    }),
  addFile: (sid, path) =>
    api(`/fix/${sid}/files`, {
      method: "POST",
      body: JSON.stringify({ path }),
    }),
  deleteFile: (sid, fid) =>
    api(`/fix/${sid}/files/${fid}`, { method: "DELETE" }),
  aiEdit: (sid, fid, prompt, selection) =>
    api(`/fix/${sid}/files/${fid}/ai-edit`, {
      method: "POST",
      body: JSON.stringify({ prompt, selection }),
    }),
  diff: (sid) => api(`/fix/${sid}/diff`),
  tree: (sid) => api(`/fix/${sid}/tree`),
  submit: (sid, overrides) =>
    api(`/fix/${sid}/submit`, {
      method: "POST",
      body: JSON.stringify(overrides ?? {}),
    }),
  rebase: (sid) => api(`/fix/${sid}/rebase`, { method: "POST", body: "{}" }),
  abandon: (sid) => api(`/fix/${sid}/abandon`, { method: "POST", body: "{}" }),
};
