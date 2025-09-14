import React, { useState } from "react";

const TYPES  = ["weapon", "armor", "consumable", "material", "quest"];
const RARITY = ["common", "uncommon", "rare", "epic", "legendary"];

export default function ItemForm({ onCreate }) {
  const [name, setName] = useState("");
  const [type, setType] = useState(TYPES[0]);
  const [rarity, setRarity] = useState(RARITY[0]);
  const [quantity, setQuantity] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      setSubmitting(true);
      await onCreate({
        name: name.trim(),
        type,
        rarity,
        quantity: Number(quantity || 0),
      });
      setName(""); setType(TYPES[0]); setRarity(RARITY[0]); setQuantity(1);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} className="mb-8 rounded-2xl border p-5 shadow-xl">
      <h2 className="mb-4 text-lg font-medium">Add Item</h2>
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
        <label className="flex flex-col gap-1">
          <span className="text-xs">Name</span>
          <input
            className="rounded-xl border  px-3 py-2 outline-none focus:ring-4 focus:ring-blue-600/30"
            placeholder="Iron Sword"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs">Type</span>
          <select
            className="rounded-xl border  px-3 py-2 outline-none focus:ring-4 focus:ring-blue-600/30"
            value={type}
            onChange={e => setType(e.target.value)}
          >
            {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs">Rarity</span>
          <select
            className="rounded-xl border  px-3 py-2 outline-none focus:ring-4 focus:ring-blue-600/30"
            value={rarity}
            onChange={e => setRarity(e.target.value)}
          >
            {RARITY.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-xs">Quantity</span>
          <input
            type="number" min="0"
            className="rounded-xl border  px-3 py-2 outline-none focus:ring-4 focus:ring-blue-600/30"
            value={quantity}
            onChange={e => setQuantity(e.target.value)}
          />
        </label>
      </div>

      <div className="mt-4">
        <button
          disabled={submitting}
          className="rounded-xl border px-4 py-2 disabled:opacity-60"
        >
          {submitting ? "Adding…" : "Add Item"}
        </button>
      </div>
    </form>
  );
}
