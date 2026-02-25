import React, { useEffect, useState, useCallback } from "react";
import "./Customers.css"; // 🔹 External CSS

export default function Customers() {
  const API_URL = "http://localhost:8080/api";

  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [searchId, setSearchId] = useState("");

  const fetchCustomers = useCallback(async () => {
    try {
      let data = [];
      if (searchId) {
        const res = await fetch(`${API_URL}/${searchId}/getcustomerId`);
        if (res.ok) {
          const customer = await res.json();
          data = customer ? [customer] : [];
        }
      } else {
        const res = await fetch(`${API_URL}/getcustomer`);
        if (res.ok) {
          const customersList = await res.json();
          data = Array.isArray(customersList) ? customersList : [];
        }
      }
      setCustomers(data);
    } catch (e) {
      console.error("Error fetching customers", e);
      setCustomers([]);
    }
  }, [searchId]);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await fetch(`${API_URL}/${editingId}/editcustomer`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      } else {
        await fetch(`${API_URL}/addcustomer`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      }
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
      });
      setEditingId(null);
      fetchCustomers();
    } catch (e) {
      console.error("Error saving customer", e);
    }
  };

  const handleEdit = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}/getcustomerId`);
      if (res.ok) {
        const customer = await res.json();
        setForm({
          firstName: customer.firstName,
          lastName: customer.lastName,
          email: customer.email,
          phone: customer.phone,
          address: customer.address,
        });
        setEditingId(customer.customer_id);
      }
    } catch (e) {
      console.error("Error fetching customer by ID", e);
    }
  };

  const resetSearch = () => {
    setSearchId("");
    fetchCustomers();
  };

  return (
    <div className="customers-container">
      <h2 className="customers-title">Customer Management</h2>

      {/* Search */}
      <div className="search-box">
        <input
          type="number"
          placeholder="Search by ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />
        <button className="btn primary" onClick={fetchCustomers}>
          Search
        </button>
        <button className="btn danger" onClick={resetSearch}>
          Reset
        </button>
      </div>

      {/* Add/Edit Form */}
      <form className="customer-form" onSubmit={handleSubmit}>
        <input
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={handleChange}
          required
        />
        <input
          name="lastName"
          placeholder="Last Name"
          value={form.lastName}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />
        <input
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        />

        <div className="form-actions">
          <button type="submit" className="btn success">
            {editingId ? "Update" : "Add"}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn warning"
              onClick={() => {
                setEditingId(null);
                setForm({
                  firstName: "",
                  lastName: "",
                  email: "",
                  phone: "",
                  address: "",
                });
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Customers List as Cards */}
      <div className="customer-list">
        {customers.length === 0 ? (
          <p className="no-data">No customers found</p>
        ) : (
          customers.map((c) => (
            <div className="customer-card" key={c.customer_id}>
              <h3>
                {c.firstName} {c.lastName}
              </h3>
              <p>
                <strong>Email:</strong> {c.email}
              </p>
              <p>
                <strong>Phone:</strong> {c.phone || "N/A"}
              </p>
              <p>
                <strong>Address:</strong> {c.address || "N/A"}
              </p>
              <div className="card-actions">
                <button
                  className="btn info"
                  onClick={() => handleEdit(c.customer_id)}
                >
                  Edit
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
