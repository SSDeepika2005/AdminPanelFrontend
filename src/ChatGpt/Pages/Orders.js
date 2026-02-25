import axios from "axios";
import React, { useEffect, useState } from "react";
import "./Orders.css"; // 🔹 External CSS

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [editId, setEditId] = useState(null);
  const [newStatus, setNewStatus] = useState("");

  const [form, setForm] = useState({
    customerName: "",
    customerEmail: "",
    shippingAddress: "",
    productId: "",
    quantity: ""
  });

  const API_BASE = "http://localhost:8080";

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${API_BASE}/fetchOrders`);
      setOrders(res.data);
    } catch (e) {
      console.error("Failed to fetch orders", e);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = async () => {
    try {
      const payload = {
        customerName: form.customerName,
        customerEmail: form.customerEmail,
        shippingAddress: form.shippingAddress,
        orderItems: [
          { productId: Number(form.productId), quantity: Number(form.quantity) }
        ]
      };

      await axios.post(`${API_BASE}/api/createorder`, payload);

      setForm({
        customerName: "",
        customerEmail: "",
        shippingAddress: "",
        productId: "",
        quantity: ""
      });

      fetchOrders();
    } catch (e) {
      console.error("Error creating order", e);
    }
  };

  const handleEdit = (id, currentStatus) => {
    setEditId(id);
    setNewStatus(currentStatus);
  };

  const handleUpdateStatus = async () => {
    try {
      await axios.patch(`${API_BASE}/${editId}/status`, { status: newStatus });
      setEditId(null);
      setNewStatus("");
      fetchOrders();
    } catch (e) {
      console.error("Error updating status", e);
    }
  };

  return (
    <div className="orders-container">
      <h2 className="orders-title">Order Management</h2>

      {/* Form */}
      <div className="order-form">
        <h3>Create New Order</h3>
        <div className="form-grid">
          <input
            name="customerName"
            placeholder="Customer Name"
            value={form.customerName}
            onChange={handleInput}
          />
          <input
            name="customerEmail"
            placeholder="Customer Email"
            value={form.customerEmail}
            onChange={handleInput}
          />
          <input
            name="shippingAddress"
            placeholder="Shipping Address"
            value={form.shippingAddress}
            onChange={handleInput}
          />
          <input
            name="productId"
            placeholder="Product ID"
            value={form.productId}
            onChange={handleInput}
          />
          <input
            name="quantity"
            placeholder="Quantity"
            value={form.quantity}
            onChange={handleInput}
          />
        </div>
        <button className="btn primary" onClick={handleAdd}>
          Add Order
        </button>
      </div>

      {/* Orders Table */}
      <table className="orders-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Email</th>
            <th>Address</th>
            <th>Status</th>
            <th>Products</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan="7" className="no-data">
                No orders found
              </td>
            </tr>
          ) : (
            orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.customerName}</td>
                <td>{o.customerEmail}</td>
                <td>{o.shippingAddress}</td>
                <td>
                  {editId === o.id ? (
                    <input
                      className="status-input"
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value)}
                    />
                  ) : (
                    <span className={`status-badge ${o.status?.toLowerCase()}`}>
                      {o.status}
                    </span>
                  )}
                </td>
                <td>
                  {o.orderItems?.length > 0 ? (
                    <ul className="items-list">
                      {o.orderItems.map((item, idx) => (
                        <li key={idx}>
                          Product {item.product?.id || item.productId} – Qty:{" "}
                          {item.quantity}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    "No Items"
                  )}
                </td>
                <td>
                  {editId === o.id ? (
                    <>
                      <button className="btn success" onClick={handleUpdateStatus}>
                        Save
                      </button>
                      <button className="btn danger" onClick={() => setEditId(null)}>
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      className="btn warning"
                      onClick={() => handleEdit(o.id, o.status)}
                    >
                      Edit
                    </button>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
