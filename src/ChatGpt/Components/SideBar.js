import { Link } from "react-router-dom";
import "./SideBar.css";

export default function Sidebar() {
  const role = localStorage.getItem("role") || "";

  // normalize role (remove ROLE_ if exists)
  const userRole = role.startsWith("ROLE_") ? role.replace("ROLE_", "") : role;

  const links = [
    { to: "/dashboard", label: "Dashboard", roles: ["ADMIN", "ORDER_MANAGER", "CUSTOMER_SERVICE", "PRODUCT_MANAGER", "ECOMMERCE_MANAGER", "SYSTEM_ADMIN"] },
    { to: "/products", label: "Product Management", roles: ["ADMIN", "PRODUCT_MANAGER", "CUSTOMER_SERVICE","ECOMMERCE_MANAGER"] },
    { to: "/customers", label: "Customer Management", roles: ["ADMIN", "ORDER_MANAGER", "CUSTOMER_SERVICE", "PRODUCT_MANAGER","ECOMMERCE_MANAGER"] },
    { to: "/orders", label: "Order Management", roles: ["ADMIN", "ORDER_MANAGER"] },
    { to: "/shipments", label: "Shipment Management", roles: ["ADMIN", "ECOMMERCE_MANAGER"] },
    { to: "/inventory", label: "Inventory Dashboard", roles: ["ADMIN", "SYSTEM_ADMIN"] },
    { to: "/systemlogs", label: "System Logs", roles: ["ADMIN", "SYSTEM_ADMIN"] }, // ✅ new log link
  ];

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">E-Commerce Admin</h2>
      <nav className="sidebar-nav">
        {links
          .filter((l) => l.roles.includes(userRole)) // only show links for user's role
          .map((l) => (
            <Link key={l.to} to={l.to} className="sidebar-link">
              {l.label}
            </Link>
          ))}
      </nav>
    </div>
  );
}
