// import React, { useEffect, useState } from "react";

// export default function Dashboard() {
//   const [counts, setCounts] = useState({ products: 0, customers: 0 });
//   const [error, setError] = useState("");

//   useEffect(() => {
//     async function loadCounts() {
//       const token = localStorage.getItem("token"); // get JWT from localStorage
//       if (!token) {
//         setError("Unauthorized! Please login.");
//         return;
//       }

//       try {
//         const BACKEND = "http://localhost:8080/api";

// const pRes = await fetch(`${BACKEND}/products/count`, {
//   headers: { Authorization: `Bearer ${token}` },
// });
// const cRes = await fetch(`${BACKEND}/customers/count`, {
//   headers: { Authorization: `Bearer ${token}` },
// });


//         if (pRes.status === 401 || cRes.status === 401) {
//           setError("Unauthorized! Token may be invalid or expired.");
//           return;
//         }

//         const pJson = await pRes.json();
//         const cJson = await cRes.json();
//         setCounts({ products: pJson.count, customers: cJson.count });
//       } catch (e) {
//         console.error("Error loading counts", e);
//         setError("Error fetching data from server.");
//       }
//     }

//     loadCounts();
//   }, []);

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Admin Dashboard</h2>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       <div style={{ display: "flex", gap: 16, marginTop: 16 }}>
//         <Card title="Total Products" value={counts.products} />
//         <Card title="Total Customers" value={counts.customers} />
//       </div>
//     </div>
//   );
// }

// function Card({ title, value }) {
//   return (
//     <div
//       style={{
//         padding: 16,
//         border: "1px solid #ddd",
//         borderRadius: 8,
//         minWidth: 180,
//       }}
//     >
//       <div style={{ fontSize: 12, color: "#555" }}>{title}</div>
//       <div style={{ fontSize: 28, fontWeight: "bold" }}>{value}</div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import YearlyReport from "../ReportChart/YearlyReport";

export default function Dashboard() {
  const [counts, setCounts] = useState({
    products: 0,
    customers: 0,
    orders: 0,
    revenue: 0,
  });
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCounts() {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Unauthorized! Please login.");
        return;
      }

      try {
        const BACKEND = "http://localhost:8080/api";

        // ✅ Fetch products count
        const pRes = await fetch(`${BACKEND}/products/counts`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const oRes=await fetch(`${BACKEND}/orders/counts`,{
          headers: {Authorization: `Bearer ${token}`}
        });
        // ✅ Fetch customers count
        const cRes = await fetch(`${BACKEND}/customers/counts`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (pRes.status === 401 || cRes.status === 401||oRes.status===401) {
          setError("Unauthorized! Token may be invalid or expired.");
          return;
        }

        const pJson = await pRes.json();
        const cJson = await cRes.json();
        const oJson = await oRes.json();

        setCounts({
          products: pJson.count, // from backend
          customers: cJson.count, // from backend
          orders: oJson.count, // you can later connect /orders/count API
          revenue: 32700, // you can later connect /revenue API
        });
      } catch (e) {
        console.error("Error loading counts", e);
        setError("Error fetching data from server.");
      }
    }

    loadCounts();
  }, []);

    

  return (
    <div style={{ minHeight: "100vh", background: "#f9fafb", padding: "2rem" }}>
      {/* Header */}
      <header style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "bold", color: "#111827" }}>
          Admin Dashboard
        </h1>
        <p style={{ color: "#6b7280", marginTop: "0.5rem" }}>
          Welcome back! Here’s what’s happening today.
        </p>
      </header>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Stats Cards */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1.5rem",
          marginBottom: "2rem",
        }}
      >
        <Card title="Total Products" value={counts.products} color="#3b82f6" />
        <Card title="Total Customers" value={counts.customers} color="#10b981" />
        <Card title="Total Orders" value={counts.orders} color="#8b5cf6" />
        <Card title="Revenue" value={`$${counts.revenue}`} color="#f59e0b" />
      </section>

      {/* Two Column Layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "2rem",
        }}
      >
       
          
          
         <div>
        <YearlyReport/>
      </div>
      </div>
    </div>
  );
}

function Card({ title, value, color }) {
  return (
    <div
      style={{
        padding: "1.5rem",
        borderRadius: "1rem",
        background: "white",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        transition: "0.2s",
      }}
    >
      <div
        style={{
          fontSize: "0.875rem",
          color: "#6b7280",
          marginBottom: "0.5rem",
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontSize: "2rem",
          fontWeight: "bold",
          background: color,
          WebkitBackgroundClip: "text",
          color: "transparent",
          display: "inline-block",
        }}
      >
        {value}
      </div>
     
    </div>
  );
}


