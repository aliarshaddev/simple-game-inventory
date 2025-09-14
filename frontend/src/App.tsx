// src/App.jsx
import React, { useEffect, useMemo, useState } from "react";
import { fetchItems, createItem, updateItemQty, deleteItem } from "./lib/api.js";
import { getUser, getToken } from "./lib/auth.js";
import Header from "./components/Header.jsx";
import Login from "./components/Login.jsx";
import ItemForm from "./components/ItemForm.jsx";
import ItemList from "./components/ItemList.jsx";

export default function App() {
  const [authedUser, setAuthedUser] = useState(getUser());
  const [isAuthed, setIsAuthed] = useState(!!getToken());
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  // whenever authenticated, load items
  useEffect(() => {
    const load = async () => {
      if (!isAuthed) return;
      try {
        setLoading(true);
        setError("");
        const data = await fetchItems();
        setItems(Array.isArray(data) ? data : data?.items ?? []);
             console.log(items);
      } catch (e) {
        setError(e?.response?.data?.message || e.message || "Failed to load items");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [isAuthed]);

  const stats = useMemo(() => {
    const totalQty = items.reduce((s, i) => s + Number(i.quantity || 0), 0);
    return { count: items.length, totalQty };
  }, [items]);

  const handleCreate = async (payload) => {
    try {
      setError("");
      const created = await createItem(payload);
      setItems(prev => [created?.item || created, ...prev]);
    } catch (e) {
      setError(e?.response?.data?.message || e.message || "Failed to add item");
    }
  };

  const handleUpdateQty = async (id, q) => {
    try {
      setBusyId(id);
      setError("");
      const res = await updateItemQty(id, Number(q));
      const updated = res?.item || res;
      setItems(prev => prev.map(i => i.id === id ? { ...i, ...updated } : i));
    } catch (e) {
      setError(e?.response?.data?.message || e.message || "Failed to update quantity");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id) => {
    try {
      setBusyId(id);
      setError("");
      await deleteItem(id);
      setItems(prev => prev.filter(i => i.id !== id));
    } catch (e) {
      setError(e?.response?.data?.message || e.message || "Failed to delete item");
    } finally {
      setBusyId(null);
    }
  };

  if (!isAuthed) {
    return (
      <div className="mx-auto max-w-5xl p-6">
        <Login onSuccess={(user) => { setAuthedUser(user); setIsAuthed(true); }} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl p-6">
      <Header
        stats={stats}
        user={authedUser}
        onLoggedOut={() => { setIsAuthed(false); setAuthedUser(null); }}
      />
      {error && (
        <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-200">
          {error}
        </div>
      )}
      <ItemForm onCreate={handleCreate} />
      <ItemList
        items={items}
        loading={loading}
        busyId={busyId}
        onUpdateQty={handleUpdateQty}
        onDelete={handleDelete}
      />
    </div>
  );
}
