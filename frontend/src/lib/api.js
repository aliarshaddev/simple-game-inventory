// src.js
import axios from "axios";
import { getToken, saveAuth, clearAuth } from "./auth";

const api = axios.create({
  baseURL: (import.meta.env.VITE_BACKEND_API_BASE_URL || "").replace(/\/+$/, ""),
  withCredentials: false, // token-based; no cookies needed
  headers: { "Content-Type": "application/json" },
});

// attach token if present
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});


// ---- Auth endpoints ----
// POST /auth/login  -> { token, user }
export const login = async ({ email, password }) => {
  const res = await api.post("/auth/login", { email, password });
  const { token, user } = res.data || {};
  if (token) saveAuth(token, user);
  return { token, user };
};

export const logout = async () => {
  // if your API has a logout: await api.post('/auth/logout')
  clearAuth();
  return { ok: true };
};

// ---- Items API ----
export const fetchItems    = () => api.get("/items").then(r => r.data.data);
export const createItem    = (payload) => api.post("/items", payload).then(r => r.data.data);
export const updateItemQty = (id, quantity) => api.patch(`/items/${id}/quantity`, { quantity }).then(r => r.data.data);
export const deleteItem    = (id) => api.delete(`/items/${id}`).then(r => r.data.data);

export default api;
