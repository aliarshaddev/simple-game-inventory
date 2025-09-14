import React, { useState } from "react";

export default function ItemList({ items, loading, busyId, onUpdateQty, onDelete }) {
  if (loading) {
    return (
      <div className="rounded-xl border border-gray-300 bg-white p-5 text-gray-700">
        Loading items…
      </div>
    );
  }
  if (!items.length) {
    return (
      <div className="rounded-xl border border-gray-300 bg-white p-5 text-gray-700">
        No items yet. Add your first one above.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-md">
      <table className="border-collapse w-full">
        <thead>
          <tr className="bg-gray-100 text-xs font-semibold uppercase tracking-wide text-gray-600">
            <th className="px-4 py-3 text-left">Name</th>
            <th className="px-4 py-3 text-left">Type</th>
            <th className="px-4 py-3 text-left">Rarity</th>
            <th className="px-4 py-3 text-left">Quantity</th>
            <th className="px-4 py-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((it) => (
            <InlineRow
              key={it.id}
              it={it}
              busy={busyId === it.id}
              onUpdateQty={onUpdateQty}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function InlineRow({ it, busy, onUpdateQty, onDelete }) {
  const [qty, setQty] = useState(it.quantity ?? 0);

  const save = (e) => {
    e.preventDefault();
    const q = Number(qty);
    if (!Number.isNaN(q) && q >= 0) onUpdateQty(it.id, q);
  };

  const rarityClass =
    it.rarity === "legendary"
      ? "bg-amber-100 text-amber-800 border-amber-300"
      : it.rarity === "epic"
      ? "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300"
      : it.rarity === "rare"
      ? "bg-emerald-100 text-emerald-800 border-emerald-300"
      : "bg-gray-100 text-gray-800 border-gray-300";

  return (
    <tr className="border-t border-gray-200 text-sm">
      <td className="px-4 py-3 font-medium text-gray-800">{it.name}</td>
      <td className="px-4 py-3">
        <span className="rounded-full border border-gray-300 bg-gray-100 px-2 py-0.5 text-xs">
          {it.type}
        </span>
      </td>
      <td className="px-4 py-3">
        <span className={`rounded-full border px-2 py-0.5 text-xs ${rarityClass}`}>
          {it.rarity}
        </span>
      </td>
      <td className="px-4 py-3">
        <form onSubmit={save} className="flex items-center gap-2">
          <input
            type="number"
            min="0"
            className="w-20 rounded-lg border border-gray-300 px-2 py-1 focus:ring-2 focus:ring-blue-400"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            disabled={busy}
          />
          <button
            disabled={busy}
            className="rounded-lg bg-green-500 px-3 py-1 text-white hover:bg-green-600 disabled:opacity-50"
          >
            {busy ? "…" : "Save"}
          </button>
        </form>
      </td>
      <td className="px-4 py-3">
        <button
          disabled={busy}
          onClick={() => onDelete(it.id)}
          className="rounded-lg bg-red-500 px-3 py-1 text-white hover:bg-red-600 disabled:opacity-50"
        >
          {busy ? "…" : "Delete"}
        </button>
      </td>
    </tr>
  );
}
