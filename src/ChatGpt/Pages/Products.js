import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";

export default function Products() {
  const API_URL = "http://localhost:8080/api/products";

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stockQuantity: "",
    imageUrl: "",
  });
  const [editingId, setEditingId] = useState(null);

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [sortBy, setSortBy] = useState("id");
  const [order, setOrder] = useState("desc");

  const [searchId, setSearchId] = useState("");

  // 🔹 filter state
  const [filter, setFilter] = useState({
    category: "",
    minPrice: "",
    maxPrice: "",
  });

  // fetch products
  const fetchProducts = useCallback(async () => {
    try {
      if (searchId) {
        const res = await axios.get(`${API_URL}/${searchId}`);
        if (res.status === 200 && res.data) {
          setProducts([res.data]);
          setTotalPages(1);
          setPage(0);
        } else {
          setProducts([]);
          setTotalPages(0);
        }
      } else {
        const res = await axios.get(`${API_URL}/page`, {
          params: { page, size: 5, sortBy, order },
        });
        setProducts(res.data.content || []);
        setTotalPages(res.data.totalPages || 0);
      }
    } catch (e) {
      console.error("Error fetching products", e);
      setProducts([]);
      setTotalPages(0);
    }
  }, [page, sortBy, order, searchId]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // form handlers
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, form);
      } else {
        await axios.post(API_URL, form);
      }
      setForm({
        name: "",
        description: "",
        price: "",
        category: "",
        stockQuantity: "",
        imageUrl: "",
      });
      setEditingId(null);
      fetchProducts();
    } catch (e) {
      console.error("Error saving product", e);
    }
  };

  const handleEdit = async (id) => {
    try {
      const res = await axios.get(`${API_URL}/${id}`);
      if (res.status === 200 && res.data) {
        setForm(res.data);
        setEditingId(res.data.id);
      }
    } catch (e) {
      console.error("Error fetching product by ID", e);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchProducts();
    } catch (e) {
      console.error("Error deleting product", e);
    }
  };

  const resetSearch = () => {
    setSearchId("");
    setPage(0);
    fetchProducts();
  };

  // filter
  const handleFilterChange = (e) =>
    setFilter({ ...filter, [e.target.name]: e.target.value });

  const applyFilter = async () => {
    try {
      const res = await axios.get(`${API_URL}/filter`, {
        params: {
          category: filter.category,
          minPrice: filter.minPrice,
          maxPrice: filter.maxPrice,
        },
      });
      setProducts(res.data || []);
      setTotalPages(1);
      setPage(0);
    } catch (e) {
      console.error("Error applying filter", e);
      setProducts([]);
    }
  };

  const resetFilter = () => {
    setFilter({ category: "", minPrice: "", maxPrice: "" });
    fetchProducts();
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <style>
        {`
          .box {
            background: #f8f9fa;
            padding: 16px;
            border-radius: 10px;
            margin-bottom: 20px;
            display: flex;
            gap: 12px;
            align-items: center;
            box-shadow: 0 2px 6px rgba(0,0,0,0.1);
          }
          .box input, .box select {
            padding: 8px;
            border-radius: 6px;
            border: 1px solid #ccc;
          }
          .box button {
            padding: 8px 16px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-weight: bold;
          }
          .apply-btn {
            background-color: #4caf50;
            color: white;
          }
          .reset-btn {
            background-color: #f44336;
            color: white;
          }
          .search-btn {
            background-color: #1976d2;
            color: white;
          }
          .form-box {
            background: #fff3e0;
            padding: 16px;
            border-radius: 10px;
            margin-bottom: 20px;
            box-shadow: 0 2px 6px rgba(0,0,0,0.1);
          }
          .form-box input {
            padding: 8px;
            margin: 6px 0;
            border-radius: 6px;
            border: 1px solid #ccc;
            width: 100%;
          }
          .form-box button {
            padding: 8px 16px;
            border-radius: 6px;
            border: none;
            margin-top: 8px;
            font-weight: bold;
            cursor: pointer;
          }
          .save-btn {
            background-color: #009688;
            color: white;
          }
          .cancel-btn {
            background-color: gray;
            color: white;
            margin-left: 8px;
          }
          table {
            border-collapse: collapse;
            width: 100%;
            background: #fff;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          }
          th {
            background: #2196f3;
            color: white;
            cursor: pointer;
          }
          tr:nth-child(even) {
            background: #f9f9f9;
          }
          tr:hover {
            background: #e3f2fd;
          }
          td, th {
            padding: 12px;
            text-align: left;
          }
        `}
      </style>

      <h2 style={{ textAlign: "center", marginBottom: 20 }}>
        Product Management
      </h2>

      {/* 🔹 Filter Box */}
      <div className="box">
        <input
          name="category"
          placeholder="Category"
          value={filter.category}
          onChange={handleFilterChange}
        />
        <input
          name="minPrice"
          type="number"
          placeholder="Min Price"
          value={filter.minPrice}
          onChange={handleFilterChange}
        />
        <input
          name="maxPrice"
          type="number"
          placeholder="Max Price"
          value={filter.maxPrice}
          onChange={handleFilterChange}
        />
        <button className="apply-btn" onClick={applyFilter}>
          Apply
        </button>
        <button className="reset-btn" onClick={resetFilter}>
          Reset
        </button>
      </div>

      {/* 🔹 Search Box */}
      <div className="box">
        <input
          type="number"
          placeholder="Search by ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />
        <button className="search-btn" onClick={fetchProducts}>
          Search
        </button>
        <button className="reset-btn" onClick={resetSearch}>
          Reset
        </button>
      </div>

      {/* 🔹 Add/Edit Product Form */}
      <div className="form-box">
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            required
          />
          <input
            name="price"
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            required
          />
          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            required
          />
          <input
            name="stockQuantity"
            type="number"
            placeholder="Stock Quantity"
            value={form.stockQuantity}
            onChange={handleChange}
            required
          />
          <input
            name="imageUrl"
            placeholder="Image URL"
            value={form.imageUrl}
            onChange={handleChange}
          />
          <button type="submit" className="save-btn">
            {editingId ? "Update Product" : "Add Product"}
          </button>
          {editingId && (
            <button
              type="button"
              className="cancel-btn"
              onClick={() => {
                setEditingId(null);
                setForm({
                  name: "",
                  description: "",
                  price: "",
                  category: "",
                  stockQuantity: "",
                  imageUrl: "",
                });
              }}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      {/* 🔹 Products Table */}
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th onClick={() => setSortBy("id")}>ID</th>
            <th onClick={() => setSortBy("name")}>Name</th>
            <th>Description</th>
            <th onClick={() => setSortBy("price")}>Price</th>
            <th onClick={() => setSortBy("category")}>Category</th>
            <th onClick={() => setSortBy("stockQuantity")}>Stock</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="8" style={{ textAlign: "center" }}>
                No products found
              </td>
            </tr>
          ) : (
            products.map((p) =>
              p ? (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>{p.description}</td>
                  <td>{p.price}</td>
                  <td>{p.category}</td>
                  <td>{p.stockQuantity}</td>
                  <td>
                    {p.imageUrl ? (
                      <img
                        src={p.imageUrl}
                        alt={p.name}
                        style={{ width: 50, height: 50, borderRadius: "5px" }}
                      />
                    ) : (
                      "N/A"
                    )}
                  </td>
                  <td>
                    <button
                      style={{ backgroundColor: "aquamarine" }}
                      onClick={() => handleEdit(p.id)}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      style={{
                        marginLeft: 8,
                        backgroundColor: "#f28b82",
                        border: "none",
                        borderRadius: "5px",
                        padding: "5px 10px",
                        cursor: "pointer",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ) : null
            )
          )}
        </tbody>
      </table>

      {/* Pagination */}
      {!searchId && (
        <div style={{ marginTop: 20, textAlign: "center" }}>
          <button
            disabled={page === 0}
            onClick={() => setPage((prev) => prev - 1)}
          >
            Prev
          </button>
          <span style={{ margin: "0 10px" }}>
            Page {page + 1} of {totalPages}
          </span>
          <button
            disabled={page + 1 >= totalPages}
            onClick={() => setPage((prev) => prev + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
