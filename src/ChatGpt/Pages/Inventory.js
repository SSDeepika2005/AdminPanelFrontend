import React, { useEffect, useState } from "react";

export default function Inventory() {
  const API_URL = "http://localhost:8080/api/inventory";

  const [inventory, setInventory] = useState([]);
  const [form, setForm] = useState({ productId: "", maxStock: "", currentStock: "" });
  const [editingId, setEditingId] = useState(null);
  const [adjustQty, setAdjustQty] = useState({});

  const fetchInventory = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setInventory(data || []);
    } catch (e) {
      console.error("Error fetching inventory", e);
    }
  };

  useEffect(() => { fetchInventory(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await fetch(`${API_URL}/${editingId}/update/${form.maxStock}`, { method: "PUT" });
      } else {
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      }
      setForm({ productId: "", maxStock: "", currentStock: "" });
      setEditingId(null);
      fetchInventory();
    } catch (e) {
      console.error("Error saving inventory", e);
    }
  };

  const handleEdit = (item) => {
    setForm({
      productId: item.productId,
      maxStock: item.maxStock,
      currentStock: item.currentStock,
    });
    setEditingId(item.id);
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      fetchInventory();
    } catch (e) {
      console.error("Error deleting inventory", e);
    }
  };

  const handleAdjust = async (id) => {
    if (!adjustQty[id]) return;
    try {
      await fetch(`${API_URL}/${id}/reduce/${adjustQty[id]}`, { method: "PUT" });
      setAdjustQty({ ...adjustQty, [id]: "" });
      fetchInventory();
    } catch (e) {
      console.error("Error adjusting stock", e);
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: "Segoe UI, sans-serif", background: "#f3f6f9", minHeight: "100vh" }}>
      <h2 style={{ textAlign: "center", color: "#0d47a1", marginBottom: 30 }}>Inventory Dashboard</h2>

      {/* 🔹 Form */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 30 }}>
        <form onSubmit={handleSubmit} style={{ display: "flex", gap: 12, background: "#ffffff", padding: 20, borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
          <input
            name="productId"
            placeholder="Product ID"
            value={form.productId}
            onChange={handleChange}
            style={{ padding: 8, borderRadius: 6, border: "1px solid #ccc", width: 100 }}
            required
          />
          <input
            name="maxStock"
            type="number"
            placeholder="Max Stock"
            value={form.maxStock}
            onChange={handleChange}
            style={{ padding: 8, borderRadius: 6, border: "1px solid #ccc", width: 100 }}
            required
          />
          <input
            name="currentStock"
            type="number"
            placeholder="Current Stock"
            value={form.currentStock}
            onChange={handleChange}
            style={{ padding: 8, borderRadius: 6, border: "1px solid #ccc", width: 100 }}
            required
          />
          <button type="submit" style={{ background: "#1976d2", color: "white", borderRadius: 6, padding: "8px 12px", fontWeight: "bold" }}>
            {editingId ? "Update" : "Add"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => { setEditingId(null); setForm({ productId: "", maxStock: "", currentStock: "" }); }}
              style={{ background: "#e53935", color: "white", borderRadius: 6, padding: "8px 12px", fontWeight: "bold" }}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      {/* 🔹 Inventory Table */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: 12, overflow: "hidden", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
          <thead style={{ background: "linear-gradient(to right, #1976d2, #42a5f5)", color: "white" }}>
            <tr>
              <th>ID</th>
              <th>Product ID</th>
              <th>Max Stock</th>
              <th>Current Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {inventory.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: 12 }}>No inventory found</td>
              </tr>
            ) : (
              inventory.map((i) => (
                <tr key={i.id} style={{ borderBottom: "1px solid #e0e0e0", textAlign: "center" }}>
                  <td>{i.id}</td>
                  <td>{i.productId}</td>
                  <td style={{ color: i.currentStock > i.maxStock ? "#e53935" : "#2e7d32", fontWeight: "bold" }}>{i.maxStock}</td>
                  <td style={{ fontWeight: "bold" }}>{i.currentStock}</td>
                  <td>
                    <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
                      <button onClick={() => handleEdit(i)} style={{ background: "#42a5f5", color: "white", border: "none", padding: "6px 10px", borderRadius: 6 }}>Edit</button>
                      <button onClick={() => handleDelete(i.id)} style={{ background: "#ef5350", color: "white", border: "none", padding: "6px 10px", borderRadius: 6 }}>Delete</button>
                      <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                        <input
                          type="number"
                          placeholder="Qty"
                          value={adjustQty[i.id] || ""}
                          onChange={(e) => setAdjustQty({ ...adjustQty, [i.id]: e.target.value })}
                          style={{ width: 60, padding: 4, borderRadius: 6, border: "1px solid #ccc" }}
                        />
                        <button onClick={() => handleAdjust(i.id)} style={{ background: "#00acc1", color: "white", border: "none", padding: "6px 8px", borderRadius: 6 }}>Adjust</button>
                      </div>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
