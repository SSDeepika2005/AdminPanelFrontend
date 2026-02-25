// import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./ChatGpt/Pages/Dashboard";
import Products from "./ChatGpt/Pages/Products";
import Customers from "./ChatGpt/Pages/Customers";
import Orders from "./ChatGpt/Pages/Orders";
import Shipments from "./ChatGpt/Pages/Shipments";
import Inventory from "./ChatGpt/Pages/Inventory";
import UserLoginpage from "./Component/UserLoginpage";
import Sidebar from "./ChatGpt/Components/SideBar";
import Header from "./ChatGpt/Components/Header";
import SystemLogs from "./ChatGpt/Pages/SystemLogs";
const PrivateRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  if (!token) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/dashboard" />; // 👈 deny access if role not allowed
  }
  return children;
};

const MainLayout = () => {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flex: 1 }}>
        <Header />
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />

          <Route
            path="/products"
            element={
              <PrivateRoute allowedRoles={["ADMIN", "ECOMMERCE_MANAGER","PRODUCT_MANAGER","CUSTOMER_SERVICE"]}>
                <Products />
              </PrivateRoute>
            }
          />

          <Route
            path="/customers"
            element={
              <PrivateRoute allowedRoles={["ADMIN", "ECOMMERCE_MANAGER","PRODUCT_MANAGER","CUSTOMER_SERVICE","ORDER_MANAGER"]}>
                <Customers />
              </PrivateRoute>
            }
          />

          <Route
            path="/orders"
            element={
              <PrivateRoute allowedRoles={["ADMIN", "ECOMMERCE_MANAGER","ORDER_MANAGER"]}>
                <Orders />
              </PrivateRoute>
            }
          />

          <Route
            path="/shipments"
            element={
              <PrivateRoute allowedRoles={["ADMIN", "ECOMMERCE_MANAGER"]}>
                <Shipments />
              </PrivateRoute>
            }
          />

          <Route
            path="/inventory"
            element={
              <PrivateRoute allowedRoles={["ADMIN"]}>
                <Inventory />
              </PrivateRoute>
            }
          />

          <Route path="*" element={<Navigate to="/dashboard" />} />
          


<Route path="/systemlogs" element={<SystemLogs />} />

        </Routes>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<UserLoginpage />} />
        <Route path="/*" element={<PrivateRoute><MainLayout /></PrivateRoute>} />
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}
