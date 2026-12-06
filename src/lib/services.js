import { API_BASE, apiFetch, uploadFetch } from "./api";

// Only real HTTP calls live here so UI components stay free of endpoint URLs.

export const inquiries = {
  create(payload) {
    return apiFetch("/api/inquiries", { method: "POST", body: payload });
  },
  /**
   * Submits the enquiry as multipart/form-data when photographs are attached.
   * `onProgress` receives an integer percentage from the XHR upload.
   */
  createWithImages(payload, files, onProgress) {
    const formData = new FormData();
    for (const [key, value] of Object.entries(payload)) {
      if (value === undefined || value === null) continue;
      formData.append(key, typeof value === "boolean" ? String(value) : value);
    }
    for (const file of files) {
      formData.append("images", file, file.name);
    }
    return uploadFetch("/api/inquiries", formData, { onProgress });
  },
};

export const contact = {
  send(payload) {
    return apiFetch("/api/contact", { method: "POST", body: payload });
  },
};

export const admin = {
  stats() {
    return apiFetch("/api/admin/stats");
  },
  list(params = {}) {
    const query = new URLSearchParams(
      Object.entries(params).filter(
        ([, value]) => value !== undefined && value !== null && value !== "",
      ),
    ).toString();
    return apiFetch(`/api/admin/inquiries${query ? `?${query}` : ""}`);
  },
  get(id) {
    return apiFetch(`/api/admin/inquiries/${id}`);
  },
  update(id, patch) {
    return apiFetch(`/api/admin/inquiries/${id}`, { method: "PATCH", body: patch });
  },
  updateStatus(id, status, note) {
    return apiFetch(`/api/admin/inquiries/${id}/status`, {
      method: "PATCH",
      body: { status, ...(note ? { note } : {}) },
    });
  },
  addNote(id, text) {
    return apiFetch(`/api/admin/inquiries/${id}/notes`, {
      method: "POST",
      body: { text },
    });
  },
  remove(id, hard = false) {
    return apiFetch(`/api/admin/inquiries/${id}${hard ? "?hard=true" : ""}`, {
      method: "DELETE",
    });
  },
  /**
   * Downloads the enquiry CSV with the current filters applied. Uses a fetch
   * with credentials (not a bare link) so the admin session is always sent.
   */
  async exportCsv(params = {}) {
    const query = new URLSearchParams(
      Object.entries(params).filter(
        ([, value]) => value !== undefined && value !== null && value !== "",
      ),
    ).toString();
    const response = await fetch(
      `${API_BASE}/api/admin/inquiries/export${query ? `?${query}` : ""}`,
      { credentials: "include" },
    );
    if (!response.ok) {
      throw new Error(`Export failed (${response.status})`);
    }
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `huurbaken-enquiries-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  },
};
