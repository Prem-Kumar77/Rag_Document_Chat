const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

export function setToken(token) {
  localStorage.setItem("token", token);
}

export function clearToken() {
  localStorage.removeItem("token");
}

async function apiFetch(path, options = {}) {
  const token = getToken();
  const headers = { ...(options.headers || {}) };

  if (!(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Something went wrong.");
  }

  return data;
}

export const api = {
  register: (name, email, password) =>
    apiFetch("/auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) }),

  login: (email, password) =>
    apiFetch("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),

  logout: () => apiFetch("/auth/logout", { method: "POST" }),

  me: () => apiFetch("/auth/me"),

  listDocuments: () => apiFetch("/documents"),

  uploadDocument: (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return apiFetch("/documents", { method: "POST", body: formData });
  },

  deleteDocument: (id) => apiFetch(`/documents/${id}`, { method: "DELETE" }),

  askQuestion: (question) =>
    apiFetch("/chat", { method: "POST", body: JSON.stringify({ question }) }),
};
