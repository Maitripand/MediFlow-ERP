import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Inventory from "../pages/Inventory";
import Billing from "../pages/Billing";
import Customers from "../pages/Customers";
import Suppliers from "../pages/Suppliers";
import Reports from "../pages/Reports";
import BillHistory from "../pages/BillHistory";
import Purchases from "../pages/Purchases";
import React from "react";

function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
})
 {
  const isLoggedIn =
    localStorage.getItem("isLoggedIn");

  return isLoggedIn === "true" ? (
    children
  ) : (
    <Navigate to="/" replace />
  );
}

function AppRoutes() {
  return (
    <Routes>
      {/* Login */}
      <Route
        path="/"
        element={<Login />}
      />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Inventory */}
      <Route
        path="/inventory"
        element={
          <ProtectedRoute>
            <Inventory />
          </ProtectedRoute>
        }
      />

      {/* Billing */}
      <Route
        path="/billing"
        element={
          <ProtectedRoute>
            <Billing />
          </ProtectedRoute>
        }
      />

      {/* Customers */}
      <Route
        path="/customers"
        element={
          <ProtectedRoute>
            <Customers />
          </ProtectedRoute>
        }
      />

      {/* Suppliers */}
      <Route
        path="/suppliers"
        element={
          <ProtectedRoute>
            <Suppliers />
          </ProtectedRoute>
        }
      />

      {/* Reports */}
      <Route
        path="/reports"
        element={
          <ProtectedRoute>
            <Reports />
          </ProtectedRoute>
        }
      />

      {/* Bill History */}
      <Route
        path="/bill-history"
        element={
          <ProtectedRoute>
            <BillHistory />
          </ProtectedRoute>
        }
      />

      {/* Purchases */}
      <Route
        path="/purchases"
        element={
          <ProtectedRoute>
            <Purchases />
          </ProtectedRoute>
        }
      />

      {/* Invalid URL */}
      <Route
        path="*"
        element={<Navigate to="/" />}
      />
    </Routes>
  );
}

export default AppRoutes;