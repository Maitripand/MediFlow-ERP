import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Inventory from "../pages/Inventory";
import Billing from "../pages/Billing";
import Customers from "../pages/Customers";
import Suppliers from "../pages/Suppliers";
import Reports from "../pages/Reports";
import BillHistory from "../pages/BillHistory";
// import MainLayout from "../layouts/MainLayout";
import Purchases from "../pages/Purchases";

function AppRoutes() {

    return (

        <Routes>

            {/* Login Page */}
            <Route
                path="/"
                element={<Login />}
            />


            {/* Dashboard */}
            <Route
                path="/dashboard"
                element={<Dashboard />}
            />


            {/* Inventory */}
            <Route
                path="/inventory"
                element={<Inventory />}
            />


            {/* Billing */}
            <Route
                path="/billing"
                element={<Billing />}
            />


            {/* Customers */}
            <Route
                path="/customers"
                element={<Customers />}
            />


            {/* Suppliers */}
            <Route
                path="/suppliers"
                element={<Suppliers />}
            />


            {/* Reports */}
            <Route
                path="/reports"
                element={<Reports />}
            />
<Route
  path="/bill-history"
  element={
    
      <BillHistory />
    
  }
/>
<Route
  path="/purchases"
  element={<Purchases />}
/>

        </Routes>

    );

}


export default AppRoutes;

