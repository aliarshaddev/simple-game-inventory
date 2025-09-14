// src/components/Header.jsx
import React from "react";
import { logout } from "../lib/api";

export default function Header({ stats, user, onLoggedOut }) {
  const handleLogout = async () => {
    await logout();
    onLoggedOut?.();
  };

  return (
    <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Game Inventory</h1>
        <div className="mt-1 text-sm">
          Signed in as <span className="font-medium">{user?.name || user?.email}</span>
        </div>
      </div>
      <div className="flex items-end gap-4">
        <div className="text-sm ">
          Items: <span className="font-semibold">{stats.count}</span> ·
          Total Qty: <span className="font-semibold">{stats.totalQty}</span>
        </div>
        <button
          onClick={handleLogout}
          className="rounded-xl border border-slate-600 px-3 py-1.5 hover:bg-slate-800/60"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
