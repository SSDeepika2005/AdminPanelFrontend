import React from "react";
import Logout from "../Pages/Logout";

export default function Header() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px",
        borderBottom: "1px solid #eee",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <strong style={{ fontSize: "18px" }}>Admin Panel</strong>
      <Logout />
    </div>
  );
}
