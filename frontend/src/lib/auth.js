// src/auth.js
const LS_TOKEN = "auth_token";
const LS_USER  = "auth_user";

export function saveAuth(token, user) {
  localStorage.setItem(LS_TOKEN, token);
  localStorage.setItem(LS_USER, JSON.stringify(user || null));
}

export function clearAuth() {
  localStorage.removeItem(LS_TOKEN);
  localStorage.removeItem(LS_USER);
}

export function getToken() {
  return localStorage.getItem(LS_TOKEN) || "";
}

export function getUser() {
  const raw = localStorage.getItem(LS_USER);
  try { return raw ? JSON.parse(raw) : null; } catch { return null; }
}
