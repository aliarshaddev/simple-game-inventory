// src/components/Login.jsx
import React, { useState } from "react";
import { login } from "../lib/api";

export default function Login({ onSuccess }) {
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      setLoading(true);
      const { token, user } = await login({ email, password });
      if (token) onSuccess?.(user);
    } catch (e) {
      setErr(e?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[60vh] grid place-items-center">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border p-6 shadow-xl">
        <h1 className="mb-4 text-2xl font-semibold tracking-tight">Sign in</h1>

        {err && <div className="mb-3 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">{err}</div>}

        <label className="mb-3 flex flex-col gap-1">
          <span className="text-xs">Email</span>
          <input
            className="rounded-xl border px-3 py-2 outline-none focus:ring-4 focus:ring-blue-600/30"
            placeholder="you@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            type="email"
            required
          />
        </label>

        <label className="mb-4 flex flex-col gap-1">
          <span className="text-xs">Password</span>
          <input
            className="rounded-xl border px-3 py-2 outline-none focus:ring-4 focus:ring-blue-600/30"
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
            type="password"
            required
          />
        </label>

        <button
          disabled={loading}
          className="w-full rounded-xl border px-4 py-2 disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
