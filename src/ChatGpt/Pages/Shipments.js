import React, { useEffect, useState } from "react";

export default function Shipments() {
  const [shipments, setShipments] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/shipmentget") // ✅ Make sure backend matches this
      .then((res) => res.json())
      .then((data) => setShipments(data))
      .catch((err) => console.error("Error fetching shipments:", err));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Shipment Management</h2>

      <table border="1" cellPadding="8" style={{ marginTop: 16, width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Order ID</th>
            <th>Status</th>
            <th>Tracking Number</th>
            <th>Delivered Date</th>
          </tr>
        </thead>
        <tbody>
          {shipments.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No data found
              </td>
            </tr>
          ) : (
            shipments.map((p) => (
              <tr key={p.shipmentId}>
                <td>{p.shipmentId}</td>
                <td>{p.orderId}</td>
                <td>{p.status}</td>
                <td>{p.trackingNumber}</td>
                <td>{p.deliveredDate}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
